import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, real, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const teams = pgTable("teams", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  color: text("color").notNull().default("#3b82f6"),
});

export const slackChannels = pgTable("slack_channels", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  channelId: text("channel_id").notNull().unique(),
  name: text("name").notNull(),
  teamId: varchar("team_id").references(() => teams.id),
  isActive: integer("is_active").notNull().default(1),
});

export const sentimentRecords = pgTable("sentiment_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  channelId: varchar("channel_id").notNull().references(() => slackChannels.id),
  teamId: varchar("team_id").references(() => teams.id),
  userId: text("user_id").notNull(), // Slack user ID
  messageId: text("message_id").notNull(),
  sentimentScore: real("sentiment_score").notNull(), // -1 to 1
  sentimentLabel: text("sentiment_label").notNull(), // excellent, good, neutral, poor, critical
  keywords: jsonb("keywords"), // Array of extracted keywords
  messageText: text("message_text"),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  date: text("date").notNull(), // YYYY-MM-DD format for aggregation
});

export const burnoutAlerts = pgTable("burnout_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull(),
  teamId: varchar("team_id").references(() => teams.id),
  sentimentScore: real("sentiment_score").notNull(),
  alertLevel: text("alert_level").notNull(), // low, medium, high, critical
  keywords: jsonb("keywords"),
  isActive: integer("is_active").notNull().default(1),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const insights = pgTable("insights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  priority: text("priority").notNull(), // high, medium, low
  category: text("category").notNull(), // burnout, positive, trend, action
  teamId: varchar("team_id").references(() => teams.id),
  actionable: integer("actionable").notNull().default(1),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert schemas
export const insertTeamSchema = createInsertSchema(teams).omit({
  id: true,
});

export const insertSlackChannelSchema = createInsertSchema(slackChannels).omit({
  id: true,
});

export const insertSentimentRecordSchema = createInsertSchema(sentimentRecords).omit({
  id: true,
  timestamp: true,
});

export const insertBurnoutAlertSchema = createInsertSchema(burnoutAlerts).omit({
  id: true,
  createdAt: true,
  lastUpdated: true,
});

export const insertInsightSchema = createInsertSchema(insights).omit({
  id: true,
  createdAt: true,
});

// Types
export type Team = typeof teams.$inferSelect;
export type InsertTeam = z.infer<typeof insertTeamSchema>;

export type SlackChannel = typeof slackChannels.$inferSelect;
export type InsertSlackChannel = z.infer<typeof insertSlackChannelSchema>;

export type SentimentRecord = typeof sentimentRecords.$inferSelect;
export type InsertSentimentRecord = z.infer<typeof insertSentimentRecordSchema>;

export type BurnoutAlert = typeof burnoutAlerts.$inferSelect;
export type InsertBurnoutAlert = z.infer<typeof insertBurnoutAlertSchema>;

export type Insight = typeof insights.$inferSelect;
export type InsertInsight = z.infer<typeof insertInsightSchema>;

// Dashboard metrics type
export type DashboardMetrics = {
  overallSentiment: number;
  activeEmployees: number;
  burnoutAlerts: number;
  weeklyMessages: number;
  sentimentTrend: number;
};

// Heatmap data type
export type HeatmapData = {
  teamId: string;
  teamName: string;
  dailyScores: { [key: string]: number }; // day -> sentiment score
  weeklyAverage: number;
};
