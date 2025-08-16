import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Insight } from "@shared/schema";
import { 
  AlertTriangle, 
  Lightbulb, 
  Clock, 
  Users,
  MessageSquare,
  TrendingUp,
  Target
} from "lucide-react";

export default function ActionableInsights() {
  const { data: insights, isLoading } = useQuery<Insight[]>({
    queryKey: ["/api/insights"],
  });

  if (isLoading) {
    return (
      <Card className="glass-dark rounded-2xl p-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-700 rounded w-1/2 mb-6"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </Card>
    );
  }

  if (!insights || insights.length === 0) {
    return (
      <Card className="glass-dark rounded-2xl p-8 border-0">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Actionable Insights</h2>
          <Badge variant="outline" className="bg-primary-500/20 text-primary-400">
            AI Generated
          </Badge>
        </div>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lightbulb className="h-8 w-8 text-primary-400" />
          </div>
          <h3 className="text-white font-medium mb-2">No Insights Available</h3>
          <p className="text-gray-400 text-sm">
            Insights will be generated once enough sentiment data is collected.
          </p>
        </div>
      </Card>
    );
  }

  const getInsightIcon = (category: string) => {
    switch (category) {
      case 'burnout': return AlertTriangle;
      case 'positive': return Lightbulb;
      case 'trend': return TrendingUp;
      case 'action': return Target;
      default: return Clock;
    }
  };

  const getInsightColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-sentiment-poor';
      case 'medium': return 'text-sentiment-neutral';
      case 'low': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const getInsightBackground = (category: string) => {
    switch (category) {
      case 'burnout': return 'bg-sentiment-poor/20';
      case 'positive': return 'bg-sentiment-excellent/20';
      case 'trend': return 'bg-primary-500/20';
      case 'action': return 'bg-sentiment-neutral/20';
      default: return 'bg-gray-700/20';
    }
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      high: 'bg-sentiment-poor/20 text-sentiment-poor',
      medium: 'bg-sentiment-neutral/20 text-sentiment-neutral',
      low: 'bg-gray-600/20 text-gray-400'
    };
    return colors[priority as keyof typeof colors] || colors.low;
  };

  return (
    <Card className="glass-dark rounded-2xl p-8 border-0">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Actionable Insights</h2>
        <Badge variant="outline" className="bg-primary-500/20 text-primary-400">
          AI Generated
        </Badge>
      </div>

      <div className="space-y-4">
        {insights.slice(0, 3).map((insight) => {
          const IconComponent = getInsightIcon(insight.category);
          
          return (
            <div
              key={insight.id}
              className="border border-gray-700 rounded-xl p-4 hover:border-primary-500/50 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <div className={`${getInsightBackground(insight.category)} p-2 rounded-lg`}>
                  <IconComponent className={getInsightColor(insight.priority)} size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-medium">{insight.title}</h3>
                    <Badge className={getPriorityBadge(insight.priority)}>
                      Priority: {insight.priority}
                    </Badge>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-3">
                    {insight.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {insight.category === 'burnout' && (
                        <Button size="sm" className="bg-primary-500 hover:bg-primary-600 text-white">
                          <Users className="mr-1 h-3 w-3" />
                          Schedule Team Meeting
                        </Button>
                      )}
                      {insight.category === 'positive' && (
                        <Button size="sm" className="bg-sentiment-excellent hover:bg-green-600 text-white">
                          <MessageSquare className="mr-1 h-3 w-3" />
                          Share Success Story
                        </Button>
                      )}
                      {insight.category === 'action' && (
                        <Button size="sm" className="bg-gray-600 hover:bg-gray-500 text-white">
                          <Clock className="mr-1 h-3 w-3" />
                          Setup Recurring Meetings
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" className="text-primary-400 hover:text-primary-300">
                        View Analysis
                      </Button>
                    </div>
                    <div className="text-gray-400 text-xs">
                      {new Date(insight.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
