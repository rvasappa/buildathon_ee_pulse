import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SlackChannel } from "@shared/schema";
import { Plus, Hash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MetricDetail } from "./metric-detail-panel";

interface SlackChannelsProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function SlackChannels({ onMetricClick }: SlackChannelsProps) {
  const { data: channels, isLoading } = useQuery<SlackChannel[]>({
    queryKey: ["/api/slack/channels"],
  });

  if (isLoading) {
    return (
      <Card className="glass-dark rounded-2xl p-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-700 rounded w-1/2 mb-6"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </Card>
    );
  }

  const getSentimentColor = (score: number): string => {
    if (score >= 80) return "text-sentiment-excellent";
    if (score >= 60) return "text-sentiment-good";
    if (score >= 40) return "text-sentiment-neutral";
    if (score >= 20) return "text-sentiment-poor";
    return "text-sentiment-critical";
  };

  const getSentimentDot = (score: number): string => {
    if (score >= 80) return "bg-sentiment-excellent";
    if (score >= 60) return "bg-sentiment-good";
    if (score >= 40) return "bg-sentiment-neutral";
    if (score >= 20) return "bg-sentiment-poor";
    return "bg-sentiment-critical";
  };

  // Mock sentiment scores for demonstration
  const getChannelScore = (channelName: string): number => {
    const scores: { [key: string]: number } = {
      'general': 82,
      'engineering': 78,
      'sales': 46,
      'marketing': 72,
      'support': 75
    };
    return scores[channelName.toLowerCase()] || 65;
  };

  return (
    <Card className="glass-dark rounded-2xl p-8 border-0">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Monitored Channels</h2>
        <Button size="sm" variant="ghost" className="text-primary-400 hover:text-primary-300">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3">
        {!channels || channels.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400 text-sm mb-4">
              No Slack channels configured yet.
            </p>
            <Button className="bg-primary-500 hover:bg-primary-600">
              <Plus className="mr-2 h-4 w-4" />
              Add Channel
            </Button>
          </div>
        ) : (
          channels.map((channel) => {
            const score = getChannelScore(channel.name);
            return (
              <div
                key={channel.id}
                className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer"
                onClick={() => onMetricClick && onMetricClick({
                  id: `channel-${channel.id}`,
                  category: 'Slack Channel',
                  title: `#${channel.name}`,
                  value: score,
                  suffix: '%',
                  description: `Sentiment analysis for ${channel.name} Slack channel`,
                  trend: score >= 70 ? 'up' : 'down',
                  trendValue: Math.floor(Math.random() * 10) + 2,
                  color: getSentimentColor(score).replace('text-', ''),
                  bgColor: getSentimentDot(score).replace('bg-', '') + '/20',
                  icon: Hash,
                  details: {
                    historicalData: [
                      { date: 'Week 1', value: Math.max(30, score - 8) },
                      { date: 'Week 2', value: Math.max(30, score - 3) },
                      { date: 'Week 3', value: score }
                    ],
                    breakdown: [
                      { label: 'Positive Messages', value: Math.floor(score * 0.6), color: 'bg-green-500' },
                      { label: 'Neutral Messages', value: Math.floor(score * 0.3), color: 'bg-yellow-500' },
                      { label: 'Negative Messages', value: Math.floor(score * 0.1), color: 'bg-red-500' }
                    ],
                    insights: [
                      `Channel sentiment is ${score >= 70 ? 'positive' : score >= 50 ? 'neutral' : 'concerning'}`,
                      channel.isActive ? 'Channel is actively monitored' : 'Channel monitoring is paused'
                    ],
                    recommendations: [
                      score < 50 ? 'Consider team engagement initiatives' : 'Maintain current communication patterns',
                      channel.isActive ? 'Continue regular monitoring' : 'Consider reactivating monitoring'
                    ],
                    affectedTeams: [channel.name.charAt(0).toUpperCase() + channel.name.slice(1)],
                    timeRange: 'Last 7 days',
                    lastUpdated: 'Today, 2:30 PM'
                  }
                })}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">#</span>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">
                      #{channel.name}
                    </div>
                    <div className="text-gray-400 text-xs">
                      {channel.isActive ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {channel.isActive ? (
                    <>
                      <div className={`w-2 h-2 ${getSentimentDot(score)} rounded-full`}></div>
                      <span className={`${getSentimentColor(score)} text-xs font-medium`}>
                        {score}%
                      </span>
                    </>
                  ) : (
                    <Badge variant="secondary" className="text-xs">
                      Inactive
                    </Badge>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
