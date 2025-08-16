import { WebClient } from "@slack/web-api";

if (!process.env.SLACK_BOT_TOKEN) {
  console.warn("⚠️  SLACK_BOT_TOKEN environment variable not set. Slack integration will be disabled.");
}

const slack = new WebClient(process.env.SLACK_BOT_TOKEN);

export interface SlackMessage {
  user: string;
  text: string;
  ts: string;
  reactions?: Array<{
    name: string;
    count: number;
    users: string[];
  }>;
  thread_ts?: string;
}

export async function getChannelHistory(
  channelId: string,
  messageLimit: number = 100,
  olderThan?: string
) {
  try {
    const result = await slack.conversations.history({
      channel: channelId,
      limit: messageLimit,
      oldest: olderThan,
      include_all_metadata: true,
    });

    if (!result.ok || !result.messages) {
      throw new Error(`Failed to fetch channel history: ${result.error}`);
    }

    return result.messages as SlackMessage[];
  } catch (error) {
    console.error("Error fetching Slack channel history:", error);
    throw error;
  }
}

export async function getChannelInfo(channelId: string) {
  try {
    const result = await slack.conversations.info({
      channel: channelId,
    });

    if (!result.ok || !result.channel) {
      throw new Error(`Failed to fetch channel info: ${result.error}`);
    }

    return result.channel;
  } catch (error) {
    console.error("Error fetching Slack channel info:", error);
    throw error;
  }
}

export async function getUserInfo(userId: string) {
  try {
    const result = await slack.users.info({
      user: userId,
    });

    if (!result.ok || !result.user) {
      throw new Error(`Failed to fetch user info: ${result.error}`);
    }

    return result.user;
  } catch (error) {
    console.error("Error fetching Slack user info:", error);
    throw error;
  }
}

export async function getThreadReplies(channelId: string, threadTs: string) {
  try {
    const result = await slack.conversations.replies({
      channel: channelId,
      ts: threadTs,
    });

    if (!result.ok || !result.messages) {
      throw new Error(`Failed to fetch thread replies: ${result.error}`);
    }

    return result.messages as SlackMessage[];
  } catch (error) {
    console.error("Error fetching Slack thread replies:", error);
    throw error;
  }
}
