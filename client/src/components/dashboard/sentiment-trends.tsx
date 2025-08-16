import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SentimentRecord } from "@shared/schema";
import { TrendingUp, ExpandIcon } from "lucide-react";
import { MetricDetail } from "./metric-detail-panel";

interface SentimentTrendsProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function SentimentTrends({ onMetricClick }: SentimentTrendsProps) {
  const { data: records, isLoading } = useQuery<SentimentRecord[]>({
    queryKey: ["/api/sentiment/records"],
  });

  if (isLoading) {
    return (
      <Card className="glass-dark rounded-2xl p-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-700 rounded w-1/2 mb-6"></div>
          <div className="h-64 bg-gray-700 rounded"></div>
        </div>
      </Card>
    );
  }

  if (!records || records.length === 0) {
    return (
      <Card className="glass-dark rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Weekly Sentiment Trends</h2>
        <p className="text-center text-gray-400">No sentiment data available yet.</p>
      </Card>
    );
  }

  // Process data for the last 7 days
  const getDailyTrends = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayRecords = records.filter(r => r.date === dateStr);
      const avgSentiment = dayRecords.length > 0
        ? dayRecords.reduce((sum, r) => sum + r.sentimentScore, 0) / dayRecords.length
        : 0;
      
      days.push({
        date: dateStr,
        sentiment: Math.round(((avgSentiment + 1) / 2) * 100),
        day: date.toLocaleDateString('en-US', { weekday: 'short' })
      });
    }
    
    return days;
  };

  const trendData = getDailyTrends();
  const currentTrend = trendData[trendData.length - 1]?.sentiment || 0;
  const previousTrend = trendData[trendData.length - 2]?.sentiment || 0;
  const trendChange = currentTrend - previousTrend;

  return (
    <Card className="glass-dark rounded-2xl p-8 border-0">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Weekly Sentiment Trends</h2>
        <Button 
          variant="ghost" 
          className="text-primary-400 hover:text-primary-300 text-sm"
          onClick={() => onMetricClick && onMetricClick({
            id: 'sentiment-trends',
            category: 'Analytics',
            title: 'Weekly Sentiment Trends',
            value: currentTrend,
            suffix: '%',
            description: 'Sentiment analysis trends over the past week',
            trend: trendChange >= 0 ? 'up' : 'down',
            trendValue: Math.abs(trendChange),
            color: 'text-primary-400',
            bgColor: 'bg-primary-500/20',
            icon: TrendingUp,
            details: {
              historicalData: trendData.map(day => ({ date: day.day, value: day.sentiment })),
              breakdown: [
                { label: 'Positive Trends', value: 65, color: 'bg-green-500' },
                { label: 'Neutral Trends', value: 25, color: 'bg-yellow-500' },
                { label: 'Negative Trends', value: 10, color: 'bg-red-500' }
              ],
              insights: [
                `Current sentiment is ${currentTrend}%`,
                `${trendChange >= 0 ? 'Positive' : 'Negative'} trend of ${Math.abs(trendChange)}% this week`
              ],
              recommendations: [
                trendChange >= 0 ? 'Maintain current strategies' : 'Investigate sentiment decline',
                'Continue regular sentiment monitoring'
              ],
              affectedTeams: ['All Teams'],
              timeRange: 'Last 7 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        >
          <ExpandIcon className="mr-1 h-4 w-4" />
          View Details
        </Button>
      </div>

      {/* Mock Chart Area */}
      <div className="relative h-64 mb-6">
        {/* Chart background grid */}
        <div className="absolute inset-0 grid grid-cols-7 grid-rows-4 gap-px opacity-20">
          {[...Array(28)].map((_, i) => (
            <div key={i} className="bg-gray-600"></div>
          ))}
        </div>
        
        {/* Trend visualization */}
        <div className="absolute inset-0 flex items-end justify-between px-2">
          {trendData.map((day, index) => (
            <div key={day.date} className="flex flex-col items-center w-12">
              <div 
                className="w-6 bg-gradient-to-t from-primary-500 to-sentiment-excellent rounded-t transition-all duration-1000"
                style={{ height: `${(day.sentiment / 100) * 200}px` }}
                title={`${day.day}: ${day.sentiment}%`}
              ></div>
            </div>
          ))}
        </div>
        
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-400 -ml-8">
          <span>100%</span>
          <span>75%</span>
          <span>50%</span>
          <span>25%</span>
          <span>0%</span>
        </div>
      </div>

      {/* X-axis labels */}
      <div className="grid grid-cols-7 gap-2 text-center text-sm text-gray-400 mb-4">
        {trendData.map((day) => (
          <span key={day.date}>{day.day}</span>
        ))}
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-sentiment-excellent rounded-full mr-2"></div>
            <span className="text-gray-300">This Week</span>
          </div>
        </div>
        <div className={`flex items-center ${trendChange >= 0 ? 'text-sentiment-excellent' : 'text-sentiment-poor'}`}>
          <TrendingUp className={`mr-1 h-4 w-4 ${trendChange < 0 ? 'rotate-180' : ''}`} />
          {trendChange >= 0 ? '+' : ''}{trendChange}%
        </div>
      </div>
    </Card>
  );
}
