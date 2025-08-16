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
      { name: "Design", color: "#f59e0b" },
      { name: "HR", color: "#ec4899" },
    ];

    const teams = [];
    for (const team of defaultTeams) {
      const createdTeam = await this.createTeam(team);
      teams.push(createdTeam);
    }

    // Create test channels
    const channels = [
      { channelId: "C1234567890", name: "general", teamId: teams[0].id, isActive: 1 },
      { channelId: "C2345678901", name: "engineering-team", teamId: teams[0].id, isActive: 1 },
      { channelId: "C3456789012", name: "marketing-discussions", teamId: teams[1].id, isActive: 1 },
      { channelId: "C4567890123", name: "sales-updates", teamId: teams[2].id, isActive: 1 },
      { channelId: "C5678901234", name: "support-tickets", teamId: teams[3].id, isActive: 1 },
      { channelId: "C6789012345", name: "design-reviews", teamId: teams[4].id, isActive: 1 },
      { channelId: "C7890123456", name: "hr-announcements", teamId: teams[5].id, isActive: 1 },
    ];

    const createdChannels = [];
    for (const channel of channels) {
      const createdChannel = await this.createSlackChannel(channel);
      createdChannels.push(createdChannel);
    }

    // Create diverse test sentiment data for the last 7 days
    await this.createTestSentimentData(teams, createdChannels);
  }

  private async createTestSentimentData(teams: Team[], channels: SlackChannel[]) {
    const employees = [
      "U001", "U002", "U003", "U004", "U005", "U006", "U007", "U008", "U009", "U010",
      "U011", "U012", "U013", "U014", "U015", "U016", "U017", "U018", "U019", "U020",
      "U021", "U022", "U023", "U024", "U025", "U026", "U027", "U028", "U029", "U030"
    ];

    // Generate sentiment data for last 7 days with realistic patterns
    for (let dayOffset = 6; dayOffset >= 0; dayOffset--) {
      const date = new Date();
      date.setDate(date.getDate() - dayOffset);
      const dateStr = date.toISOString().split('T')[0];
      
      // Different patterns for each team
      const teamPatterns = {
        [teams[0].id]: this.getEngineeringSentiment(dayOffset), // Engineering - declining toward deadline
        [teams[1].id]: this.getMarketingSentiment(dayOffset), // Marketing - campaign excitement
        [teams[2].id]: this.getSalesSentiment(dayOffset), // Sales - quarter pressure
        [teams[3].id]: this.getSupportSentiment(dayOffset), // Support - stress from tickets
        [teams[4].id]: this.getDesignSentiment(dayOffset), // Design - creative flow
        [teams[5].id]: this.getHRSentiment(dayOffset), // HR - steady positive
      };

      // Create messages for each team
      for (const team of teams) {
        const teamChannels = channels.filter(c => c.teamId === team.id);
        const teamEmployees = employees.slice(0, Math.floor(Math.random() * 8) + 3); // 3-10 employees per team
        
        for (const employee of teamEmployees) {
          const messagesCount = Math.floor(Math.random() * 5) + 1; // 1-5 messages per employee per day
          
          for (let i = 0; i < messagesCount; i++) {
            const channel = teamChannels[Math.floor(Math.random() * teamChannels.length)];
            const sentimentInfo = teamPatterns[team.id];
            const sentimentScore = this.randomSentimentInRange(sentimentInfo.min, sentimentInfo.max);
            
            await this.createSentimentRecord({
              channelId: channel.id,
              teamId: team.id,
              userId: employee,
              messageId: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              sentimentScore,
              sentimentLabel: this.getSentimentLabel(sentimentScore),
              keywords: this.getRandomKeywords(sentimentScore),
              messageText: this.generateSampleMessage(sentimentScore, team.name),
              date: dateStr
            });
          }
        }
      }
    }

    // Create some burnout alerts for realism
    await this.createBurnoutAlert({
      userId: "U005",
      teamId: teams[2].id, // Sales team
      sentimentScore: -0.7,
      alertLevel: "high",
      keywords: ["overwhelmed", "deadline", "stressed"],
      isActive: 1
    });

    await this.createBurnoutAlert({
      userId: "U018",
      teamId: teams[3].id, // Support team
      sentimentScore: -0.8,
      alertLevel: "critical",
      keywords: ["burnout", "too much work", "need help"],
      isActive: 1
    });

    // Create insights
    await this.createInsight({
      title: "Marketing Team Shows Strong Momentum",
      description: "Marketing team sentiment increased 23% this week following successful campaign launch. Consider sharing their strategies with other teams.",
      priority: "medium",
      category: "positive",
      teamId: teams[1].id,
      actionable: 1
    });

    await this.createInsight({
      title: "Support Team Burnout Risk Detected",
      description: "Support team showing 67% negative sentiment with 2 high-risk burnout alerts. Immediate intervention recommended.",
      priority: "high",
      category: "burnout",
      teamId: teams[3].id,
      actionable: 1
    });
  }

  private getEngineeringSentiment(dayOffset: number) {
    // Engineering starts good but declines toward deadline (day 0)
    const base = 0.6 - (dayOffset * 0.15);
    return { min: Math.max(base - 0.2, -0.8), max: Math.min(base + 0.2, 0.8) };
  }

  private getMarketingSentiment(dayOffset: number) {
    // Marketing has excitement building (campaign launch)
    const base = 0.2 + ((6 - dayOffset) * 0.12);
    return { min: Math.max(base - 0.15, -0.5), max: Math.min(base + 0.15, 0.9) };
  }

  private getSalesSentiment(dayOffset: number) {
    // Sales under quarter pressure - mixed results
    const base = dayOffset < 3 ? -0.2 : 0.3; // Bad start, better end
    return { min: base - 0.3, max: base + 0.3 };
  }

  private getSupportSentiment(dayOffset: number) {
    // Support consistently stressed
    const base = -0.4;
    return { min: base - 0.2, max: base + 0.4 };
  }

  private getDesignSentiment(dayOffset: number) {
    // Design team in creative flow - generally positive
    const base = 0.5;
    return { min: base - 0.2, max: base + 0.3 };
  }

  private getHRSentiment(dayOffset: number) {
    // HR steady and positive
    const base = 0.4;
    return { min: base - 0.1, max: base + 0.2 };
  }

  private randomSentimentInRange(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }

  private getSentimentLabel(score: number): string {
    if (score >= 0.6) return 'excellent';
    if (score >= 0.2) return 'good';
    if (score >= -0.2) return 'neutral';
    if (score >= -0.6) return 'poor';
    return 'critical';
  }

  private getRandomKeywords(sentimentScore: number): string[] {
    if (sentimentScore >= 0.6) {
      return ["great", "awesome", "excited", "progress", "achievement"].slice(0, Math.floor(Math.random() * 3) + 1);
    } else if (sentimentScore >= 0.2) {
      return ["good", "working", "collaboration", "team"].slice(0, Math.floor(Math.random() * 2) + 1);
    } else if (sentimentScore >= -0.2) {
      return ["meeting", "update", "project"].slice(0, Math.floor(Math.random() * 2) + 1);
    } else if (sentimentScore >= -0.6) {
      return ["difficult", "issue", "problem", "deadline"].slice(0, Math.floor(Math.random() * 2) + 1);
    } else {
      return ["overwhelmed", "stressed", "burnout", "help", "too much"].slice(0, Math.floor(Math.random() * 3) + 1);
    }
  }

  private generateSampleMessage(sentimentScore: number, teamName: string): string {
    const messages = {
      excellent: [
        "Amazing progress on the project today! 🚀",
        "Really excited about what we accomplished this week",
        "Great collaboration with the team, loving this energy!",
        "Fantastic results on the latest release 💪"
      ],
      good: [
        "Good meeting today, looking forward to next steps",
        "Making solid progress on our goals",
        "Team is working well together",
        "Happy with how things are moving"
      ],
      neutral: [
        "Regular standup update - working on assigned tasks",
        "Completed the requirements review",
        "Meeting scheduled for tomorrow",
        "Standard project check-in"
      ],
      poor: [
        "Struggling with the current deadline pressure",
        "Having some difficulties with the new requirements",
        "This issue is taking longer than expected",
        "Need to resolve some blockers"
      ],
      critical: [
        "Feeling completely overwhelmed with current workload",
        "Can't handle all these urgent requests",
        "Really stressed about meeting these impossible deadlines",
        "Need immediate help, this is too much"
      ]
    };
    
    let category = 'neutral';
    if (sentimentScore >= 0.6) category = 'excellent';
    else if (sentimentScore >= 0.2) category = 'good';
    else if (sentimentScore >= -0.2) category = 'neutral';
    else if (sentimentScore >= -0.6) category = 'poor';
    else category = 'critical';
    
    const messageList = messages[category as keyof typeof messages];
    return messageList[Math.floor(Math.random() * messageList.length)];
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
