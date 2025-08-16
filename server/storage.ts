import { 
  type Team, type InsertTeam,
  type SlackChannel, type InsertSlackChannel,
  type SentimentRecord, type InsertSentimentRecord,
  type BurnoutAlert, type InsertBurnoutAlert,
  type Insight, type InsertInsight,
  type DashboardMetrics, type HeatmapData
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Teams
  getTeams(): Promise<Team[]>;
  getTeam(id: string): Promise<Team | undefined>;
  createTeam(team: InsertTeam): Promise<Team>;
  
  // Slack Channels
  getSlackChannels(): Promise<SlackChannel[]>;
  getActiveSlackChannels(): Promise<SlackChannel[]>;
  getSlackChannel(id: string): Promise<SlackChannel | undefined>;
  getSlackChannelByChannelId(channelId: string): Promise<SlackChannel | undefined>;
  createSlackChannel(channel: InsertSlackChannel): Promise<SlackChannel>;
  updateSlackChannelStatus(id: string, isActive: number): Promise<SlackChannel | undefined>;
  
  // Sentiment Records
  getSentimentRecords(limit?: number): Promise<SentimentRecord[]>;
  getSentimentRecordsByTeam(teamId: string, days?: number): Promise<SentimentRecord[]>;
  getSentimentRecordsByChannel(channelId: string, days?: number): Promise<SentimentRecord[]>;
  getSentimentRecordsByUser(userId: string, days?: number): Promise<SentimentRecord[]>;
  createSentimentRecord(record: InsertSentimentRecord): Promise<SentimentRecord>;
  
  // Burnout Alerts
  getBurnoutAlerts(): Promise<BurnoutAlert[]>;
  getActiveBurnoutAlerts(): Promise<BurnoutAlert[]>;
  getBurnoutAlertsByTeam(teamId: string): Promise<BurnoutAlert[]>;
  createBurnoutAlert(alert: InsertBurnoutAlert): Promise<BurnoutAlert>;
  updateBurnoutAlertStatus(id: string, isActive: number): Promise<BurnoutAlert | undefined>;
  
  // Insights
  getInsights(): Promise<Insight[]>;
  getInsightsByTeam(teamId: string): Promise<Insight[]>;
  createInsight(insight: InsertInsight): Promise<Insight>;
  
  // Dashboard Analytics
  getDashboardMetrics(): Promise<DashboardMetrics>;
  getHeatmapData(): Promise<HeatmapData[]>;
}

export class MemStorage implements IStorage {
  private teams: Map<string, Team>;
  private slackChannels: Map<string, SlackChannel>;
  private sentimentRecords: Map<string, SentimentRecord>;
  private burnoutAlerts: Map<string, BurnoutAlert>;
  private insights: Map<string, Insight>;

  constructor() {
    this.teams = new Map();
    this.slackChannels = new Map();
    this.sentimentRecords = new Map();
    this.burnoutAlerts = new Map();
    this.insights = new Map();
    
    // Initialize with default teams
    this.initializeDefaultData();
  }

  private async initializeDefaultData() {
    const defaultTeams = [
      { name: "Engineering", color: "#3b82f6" },
      { name: "Marketing", color: "#8b5cf6" },
      { name: "Sales", color: "#ef4444" },
      { name: "Support", color: "#10b981" },
    ];

    for (const team of defaultTeams) {
      await this.createTeam(team);
    }
  }

  // Teams
  async getTeams(): Promise<Team[]> {
    return Array.from(this.teams.values());
  }

  async getTeam(id: string): Promise<Team | undefined> {
    return this.teams.get(id);
  }

  async createTeam(insertTeam: InsertTeam): Promise<Team> {
    const id = randomUUID();
    const team: Team = { 
      ...insertTeam, 
      id,
      color: insertTeam.color || "#3b82f6"
    };
    this.teams.set(id, team);
    return team;
  }

  // Slack Channels
  async getSlackChannels(): Promise<SlackChannel[]> {
    return Array.from(this.slackChannels.values());
  }

  async getActiveSlackChannels(): Promise<SlackChannel[]> {
    return Array.from(this.slackChannels.values()).filter(channel => channel.isActive === 1);
  }

  async getSlackChannel(id: string): Promise<SlackChannel | undefined> {
    return this.slackChannels.get(id);
  }

  async getSlackChannelByChannelId(channelId: string): Promise<SlackChannel | undefined> {
    return Array.from(this.slackChannels.values()).find(channel => channel.channelId === channelId);
  }

  async createSlackChannel(insertChannel: InsertSlackChannel): Promise<SlackChannel> {
    const id = randomUUID();
    const channel: SlackChannel = { 
      ...insertChannel, 
      id,
      teamId: insertChannel.teamId || null,
      isActive: insertChannel.isActive || 1
    };
    this.slackChannels.set(id, channel);
    return channel;
  }

  async updateSlackChannelStatus(id: string, isActive: number): Promise<SlackChannel | undefined> {
    const channel = this.slackChannels.get(id);
    if (channel) {
      channel.isActive = isActive;
      this.slackChannels.set(id, channel);
      return channel;
    }
    return undefined;
  }

  // Sentiment Records
  async getSentimentRecords(limit: number = 100): Promise<SentimentRecord[]> {
    const records = Array.from(this.sentimentRecords.values())
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return records.slice(0, limit);
  }

  async getSentimentRecordsByTeam(teamId: string, days: number = 7): Promise<SentimentRecord[]> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return Array.from(this.sentimentRecords.values())
      .filter(record => record.teamId === teamId && new Date(record.timestamp) >= cutoffDate)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async getSentimentRecordsByChannel(channelId: string, days: number = 7): Promise<SentimentRecord[]> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return Array.from(this.sentimentRecords.values())
      .filter(record => record.channelId === channelId && new Date(record.timestamp) >= cutoffDate)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async getSentimentRecordsByUser(userId: string, days: number = 7): Promise<SentimentRecord[]> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return Array.from(this.sentimentRecords.values())
      .filter(record => record.userId === userId && new Date(record.timestamp) >= cutoffDate)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async createSentimentRecord(insertRecord: InsertSentimentRecord): Promise<SentimentRecord> {
    const id = randomUUID();
    const record: SentimentRecord = { 
      ...insertRecord, 
      id, 
      timestamp: new Date(),
      teamId: insertRecord.teamId || null,
      keywords: insertRecord.keywords || null,
      messageText: insertRecord.messageText || null
    };
    this.sentimentRecords.set(id, record);
    return record;
  }

  // Burnout Alerts
  async getBurnoutAlerts(): Promise<BurnoutAlert[]> {
    return Array.from(this.burnoutAlerts.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getActiveBurnoutAlerts(): Promise<BurnoutAlert[]> {
    return Array.from(this.burnoutAlerts.values())
      .filter(alert => alert.isActive === 1)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getBurnoutAlertsByTeam(teamId: string): Promise<BurnoutAlert[]> {
    return Array.from(this.burnoutAlerts.values())
      .filter(alert => alert.teamId === teamId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createBurnoutAlert(insertAlert: InsertBurnoutAlert): Promise<BurnoutAlert> {
    const id = randomUUID();
    const now = new Date();
    const alert: BurnoutAlert = { 
      ...insertAlert, 
      id, 
      createdAt: now,
      lastUpdated: now,
      teamId: insertAlert.teamId || null,
      keywords: insertAlert.keywords || null,
      isActive: insertAlert.isActive || 1
    };
    this.burnoutAlerts.set(id, alert);
    return alert;
  }

  async updateBurnoutAlertStatus(id: string, isActive: number): Promise<BurnoutAlert | undefined> {
    const alert = this.burnoutAlerts.get(id);
    if (alert) {
      alert.isActive = isActive;
      alert.lastUpdated = new Date();
      this.burnoutAlerts.set(id, alert);
      return alert;
    }
    return undefined;
  }

  // Insights
  async getInsights(): Promise<Insight[]> {
    return Array.from(this.insights.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getInsightsByTeam(teamId: string): Promise<Insight[]> {
    return Array.from(this.insights.values())
      .filter(insight => insight.teamId === teamId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createInsight(insertInsight: InsertInsight): Promise<Insight> {
    const id = randomUUID();
    const insight: Insight = { 
      ...insertInsight, 
      id, 
      createdAt: new Date(),
      teamId: insertInsight.teamId || null,
      actionable: insertInsight.actionable || 1
    };
    this.insights.set(id, insight);
    return insight;
  }

  // Dashboard Analytics
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const records = await this.getSentimentRecords(1000);
    const alerts = await this.getActiveBurnoutAlerts();
    
    // Calculate overall sentiment
    const totalSentiment = records.reduce((sum, record) => sum + record.sentimentScore, 0);
    const avgSentiment = records.length > 0 ? totalSentiment / records.length : 0;
    const overallSentiment = Math.round(((avgSentiment + 1) / 2) * 100); // Convert from -1,1 to 0,100
    
    // Count unique users
    const uniqueUsers = new Set(records.map(r => r.userId));
    
    // Calculate weekly messages (last 7 days)
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weeklyMessages = records.filter(r => new Date(r.timestamp) >= weekAgo).length;
    
    return {
      overallSentiment,
      activeEmployees: uniqueUsers.size,
      burnoutAlerts: alerts.length,
      weeklyMessages,
      sentimentTrend: 5 // Placeholder for trend calculation
    };
  }

  async getHeatmapData(): Promise<HeatmapData[]> {
    const teams = await this.getTeams();
    const records = await this.getSentimentRecords(1000);
    
    return teams.map(team => {
      const teamRecords = records.filter(r => r.teamId === team.id);
      
      // Group by date
      const dailyScores: { [key: string]: number } = {};
      const dailyCounts: { [key: string]: number } = {};
      
      teamRecords.forEach(record => {
        const date = record.date;
        if (!dailyScores[date]) {
          dailyScores[date] = 0;
          dailyCounts[date] = 0;
        }
        dailyScores[date] += record.sentimentScore;
        dailyCounts[date]++;
      });
      
      // Average the scores and convert to percentage
      Object.keys(dailyScores).forEach(date => {
        const avg = dailyScores[date] / dailyCounts[date];
        dailyScores[date] = Math.round(((avg + 1) / 2) * 100);
      });
      
      // Calculate weekly average
      const scores = Object.values(dailyScores);
      const weeklyAverage = scores.length > 0 
        ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
        : 50;
      
      return {
        teamId: team.id,
        teamName: team.name,
        dailyScores,
        weeklyAverage
      };
    });
  }
}

export const storage = new MemStorage();
