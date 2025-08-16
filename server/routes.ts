import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { getChannelHistory, getChannelInfo } from "./services/slack";
import { analyzeSentiment, getSentimentLabel, isBurnoutRisk } from "./services/sentiment";
import { 
  insertSlackChannelSchema, 
  insertSentimentRecordSchema,
  insertBurnoutAlertSchema,
  insertInsightSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  // WebSocket server for real-time updates
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  // Store connected clients
  const clients = new Set<WebSocket>();
  
  wss.on('connection', (ws) => {
    clients.add(ws);
    console.log('Client connected to WebSocket');
    
    ws.on('close', () => {
      clients.delete(ws);
      console.log('Client disconnected from WebSocket');
    });
  });
  
  // Broadcast to all connected clients
  function broadcast(data: any) {
    clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  }

  // Dashboard metrics endpoint
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      const metrics = await storage.getDashboardMetrics();
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching dashboard metrics:", error);
      res.status(500).json({ message: "Failed to fetch dashboard metrics" });
    }
  });

  // Heatmap data endpoint
  app.get("/api/dashboard/heatmap", async (req, res) => {
    try {
      const heatmapData = await storage.getHeatmapData();
      res.json(heatmapData);
    } catch (error) {
      console.error("Error fetching heatmap data:", error);
      res.status(500).json({ message: "Failed to fetch heatmap data" });
    }
  });

  // Teams endpoints
  app.get("/api/teams", async (req, res) => {
    try {
      const teams = await storage.getTeams();
      res.json(teams);
    } catch (error) {
      console.error("Error fetching teams:", error);
      res.status(500).json({ message: "Failed to fetch teams" });
    }
  });

  // Slack channels endpoints
  app.get("/api/slack/channels", async (req, res) => {
    try {
      const channels = await storage.getSlackChannels();
      res.json(channels);
    } catch (error) {
      console.error("Error fetching Slack channels:", error);
      res.status(500).json({ message: "Failed to fetch Slack channels" });
    }
  });

  app.post("/api/slack/channels", async (req, res) => {
    try {
      const validatedData = insertSlackChannelSchema.parse(req.body);
      
      // Verify channel exists in Slack
      try {
        const channelInfo = await getChannelInfo(validatedData.channelId);
        validatedData.name = channelInfo.name || validatedData.name;
      } catch (slackError) {
        return res.status(400).json({ 
          message: "Channel not found in Slack workspace or bot lacks access" 
        });
      }
      
      const channel = await storage.createSlackChannel(validatedData);
      
      broadcast({ type: 'channelAdded', data: channel });
      
      res.status(201).json(channel);
    } catch (error) {
      console.error("Error creating Slack channel:", error);
      res.status(400).json({ message: "Failed to create Slack channel" });
    }
  });

  // Sentiment records endpoints
  app.get("/api/sentiment/records", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
      const records = await storage.getSentimentRecords(limit);
      res.json(records);
    } catch (error) {
      console.error("Error fetching sentiment records:", error);
      res.status(500).json({ message: "Failed to fetch sentiment records" });
    }
  });

  app.get("/api/sentiment/records/team/:teamId", async (req, res) => {
    try {
      const { teamId } = req.params;
      const days = req.query.days ? parseInt(req.query.days as string) : 7;
      const records = await storage.getSentimentRecordsByTeam(teamId, days);
      res.json(records);
    } catch (error) {
      console.error("Error fetching team sentiment records:", error);
      res.status(500).json({ message: "Failed to fetch team sentiment records" });
    }
  });

  // Burnout alerts endpoints
  app.get("/api/burnout/alerts", async (req, res) => {
    try {
      const alerts = await storage.getActiveBurnoutAlerts();
      res.json(alerts);
    } catch (error) {
      console.error("Error fetching burnout alerts:", error);
      res.status(500).json({ message: "Failed to fetch burnout alerts" });
    }
  });

  app.post("/api/burnout/alerts/:id/dismiss", async (req, res) => {
    try {
      const { id } = req.params;
      const alert = await storage.updateBurnoutAlertStatus(id, 0);
      
      if (!alert) {
        return res.status(404).json({ message: "Alert not found" });
      }
      
      broadcast({ type: 'alertDismissed', data: alert });
      
      res.json(alert);
    } catch (error) {
      console.error("Error dismissing burnout alert:", error);
      res.status(500).json({ message: "Failed to dismiss burnout alert" });
    }
  });

  // Insights endpoints
  app.get("/api/insights", async (req, res) => {
    try {
      const insights = await storage.getInsights();
      res.json(insights);
    } catch (error) {
      console.error("Error fetching insights:", error);
      res.status(500).json({ message: "Failed to fetch insights" });
    }
  });

  // Slack data collection endpoint
  app.post("/api/slack/collect", async (req, res) => {
    try {
      const channels = await storage.getActiveSlackChannels();
      let totalProcessed = 0;
      
      for (const channel of channels) {
        try {
          // Get messages from the last 24 hours
          const oneDayAgo = new Date();
          oneDayAgo.setDate(oneDayAgo.getDate() - 1);
          const oldestTimestamp = (oneDayAgo.getTime() / 1000).toString();
          
          const messages = await getChannelHistory(channel.channelId, 100, oldestTimestamp);
          
          for (const message of messages) {
            if (!message.text || message.text.trim().length === 0) continue;
            
            // Analyze sentiment
            const sentiment = analyzeSentiment(message.text);
            const sentimentLabel = getSentimentLabel(sentiment.compound);
            
            // Create sentiment record
            const today = new Date().toISOString().split('T')[0];
            const sentimentRecord = await storage.createSentimentRecord({
              channelId: channel.id,
              teamId: channel.teamId,
              userId: message.user,
              messageId: message.ts,
              sentimentScore: sentiment.compound,
              sentimentLabel,
              keywords: sentiment.keywords,
              messageText: message.text,
              date: today
            });
            
            // Check for burnout risk
            if (isBurnoutRisk(sentiment, message.text)) {
              // Check if user already has an active alert
              const existingAlerts = await storage.getBurnoutAlerts();
              const hasActiveAlert = existingAlerts.some(alert => 
                alert.userId === message.user && alert.isActive === 1
              );
              
              if (!hasActiveAlert) {
                const burnoutAlert = await storage.createBurnoutAlert({
                  userId: message.user,
                  teamId: channel.teamId,
                  sentimentScore: sentiment.compound,
                  alertLevel: sentiment.compound <= -0.7 ? 'critical' : 'high',
                  keywords: sentiment.keywords,
                  isActive: 1
                });
                
                broadcast({ type: 'newBurnoutAlert', data: burnoutAlert });
              }
            }
            
            totalProcessed++;
          }
        } catch (channelError) {
          console.error(`Error processing channel ${channel.name}:`, channelError);
        }
      }
      
      // Generate insights based on recent data
      await generateInsights();
      
      broadcast({ 
        type: 'dataUpdated', 
        data: { processedMessages: totalProcessed, timestamp: new Date() }
      });
      
      res.json({ processedMessages: totalProcessed });
    } catch (error) {
      console.error("Error collecting Slack data:", error);
      res.status(500).json({ message: "Failed to collect Slack data" });
    }
  });

  // Helper function to generate insights
  async function generateInsights() {
    const teams = await storage.getTeams();
    const alerts = await storage.getActiveBurnoutAlerts();
    
    for (const team of teams) {
      const teamRecords = await storage.getSentimentRecordsByTeam(team.id, 7);
      const teamAlerts = alerts.filter(alert => alert.teamId === team.id);
      
      // Calculate team average sentiment
      if (teamRecords.length > 0) {
        const avgSentiment = teamRecords.reduce((sum, record) => sum + record.sentimentScore, 0) / teamRecords.length;
        
        if (avgSentiment <= -0.3 && teamAlerts.length >= 2) {
          // High priority insight for struggling team
          await storage.createInsight({
            title: `${team.name} Team Requires Immediate Attention`,
            description: `Detected ${Math.round((1 - (avgSentiment + 1) / 2) * 100)}% negative sentiment spike in ${team.name}. ${teamAlerts.length} team members showing signs of stress.`,
            priority: 'high',
            category: 'burnout',
            teamId: team.id,
            actionable: 1
          });
        } else if (avgSentiment >= 0.6) {
          // Positive insight for high-performing team
          await storage.createInsight({
            title: `${team.name} Team Momentum is Strong`,
            description: `${team.name} shows ${Math.round(((avgSentiment + 1) / 2) * 100)}% positive sentiment with increasing collaboration. Consider showcasing their success to other teams.`,
            priority: 'medium',
            category: 'positive',
            teamId: team.id,
            actionable: 1
          });
        }
      }
    }
  }

  // Schedule data collection every 30 minutes
  setInterval(async () => {
    try {
      const response = await fetch('http://localhost:5000/api/slack/collect', {
        method: 'POST',
      });
      if (response.ok) {
        console.log('Scheduled data collection completed');
      }
    } catch (error) {
      console.error('Scheduled data collection failed:', error);
    }
  }, 30 * 60 * 1000); // 30 minutes

  return httpServer;
}
