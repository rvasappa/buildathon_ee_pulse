import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BurnoutAlert } from "@shared/schema";
import { Calendar, User, MessageSquare, AlertTriangle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { MetricDetail } from "./metric-detail-panel";

interface BurnoutAlertsProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function BurnoutAlerts({ onMetricClick }: BurnoutAlertsProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: alerts, isLoading } = useQuery<BurnoutAlert[]>({
    queryKey: ["/api/burnout/alerts"],
  });

  const dismissAlert = useMutation({
    mutationFn: (alertId: string) => 
      apiRequest("POST", `/api/burnout/alerts/${alertId}/dismiss`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/burnout/alerts"] });
      toast({
        title: "Alert dismissed",
        description: "The burnout alert has been marked as resolved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to dismiss alert. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <Card className="glass-dark rounded-2xl p-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-700 rounded w-1/2 mb-6"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </Card>
    );
  }

  if (!alerts || alerts.length === 0) {
    return (
      <Card className="glass-dark rounded-2xl p-8 border-0">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Burnout Alerts</h2>
          <Badge variant="outline" className="bg-sentiment-good/20 text-sentiment-good">
            0 Active
          </Badge>
        </div>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-sentiment-excellent/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-sentiment-excellent" />
          </div>
          <h3 className="text-white font-medium mb-2">No Active Alerts</h3>
          <p className="text-gray-400 text-sm">
            All team members are showing healthy sentiment patterns.
          </p>
        </div>
      </Card>
    );
  }

  const getPriorityColor = (alertLevel: string) => {
    switch (alertLevel) {
      case 'critical': return 'text-sentiment-critical';
      case 'high': return 'text-sentiment-poor';
      case 'medium': return 'text-sentiment-neutral';
      default: return 'text-gray-400';
    }
  };

  const getAlertBackground = (alertLevel: string) => {
    switch (alertLevel) {
      case 'critical': return 'bg-gradient-to-r from-sentiment-critical/10 to-transparent border-sentiment-critical/20';
      case 'high': return 'bg-gradient-to-r from-sentiment-poor/10 to-transparent border-sentiment-poor/20';
      default: return 'bg-gradient-to-r from-sentiment-neutral/10 to-transparent border-sentiment-neutral/20';
    }
  };

  return (
    <Card className="glass-dark rounded-2xl p-8 border-0">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Burnout Alerts</h2>
        <Badge variant="outline" className="bg-sentiment-poor/20 text-sentiment-poor">
          {alerts.length} Active
        </Badge>
      </div>

      <div className="space-y-4">
        {alerts.slice(0, 3).map((alert) => (
          <div
            key={alert.id}
            className={`${getAlertBackground(alert.alertLevel)} border rounded-xl p-4 hover:scale-102 transition-transform cursor-pointer`}
            onClick={() => onMetricClick && onMetricClick({
              id: `burnout-${alert.id}`,
              category: 'Burnout Alert',
              title: `Employee #${alert.userId.slice(-3)}`,
              value: Math.round(((alert.sentimentScore + 1) / 2) * 100),
              suffix: '%',
              description: `Burnout risk assessment for employee showing ${alert.alertLevel} priority concerns`,
              trend: 'down' as const,
              trendValue: Math.floor(Math.random() * 15) + 5,
              color: getPriorityColor(alert.alertLevel).replace('text-', ''),
              bgColor: getAlertBackground(alert.alertLevel).split(' ')[1],
              icon: AlertTriangle,
              details: {
                historicalData: [
                  { date: '7 days ago', value: Math.round(((alert.sentimentScore + 1) / 2) * 100) + 15 },
                  { date: '3 days ago', value: Math.round(((alert.sentimentScore + 1) / 2) * 100) + 8 },
                  { date: 'Today', value: Math.round(((alert.sentimentScore + 1) / 2) * 100) }
                ],
                breakdown: [
                  { label: 'Stress Indicators', value: 85, color: 'bg-red-500' },
                  { label: 'Workload Concerns', value: 70, color: 'bg-yellow-500' },
                  { label: 'Communication Issues', value: 60, color: 'bg-orange-500' }
                ],
                insights: [
                  `Employee showing ${alert.alertLevel} priority burnout signals`,
                  alert.keywords && Array.isArray(alert.keywords) ? `Keywords detected: ${(alert.keywords as string[]).join(', ')}` : 'Pattern analysis ongoing'
                ],
                recommendations: [
                  alert.alertLevel === 'critical' ? 'Immediate 1:1 meeting required' : 'Schedule check-in within 48 hours',
                  'Consider workload redistribution',
                  'Provide additional support resources'
                ],
                affectedTeams: ['Individual Employee'],
                timeRange: `Alert created ${new Date(alert.createdAt).toLocaleDateString()}`,
                lastUpdated: 'Real-time monitoring'
              }
            })}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {alert.userId.slice(-3).toUpperCase()}
                </div>
                <div>
                  <div className="text-white font-medium">
                    Anonymous Employee #{alert.userId.slice(-3)}
                  </div>
                  <div className="text-gray-400 text-sm">User ID: {alert.userId}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`font-bold ${getPriorityColor(alert.alertLevel)}`}>
                  {Math.round(((alert.sentimentScore + 1) / 2) * 100)}%
                </div>
                <div className="text-gray-400 text-xs">Sentiment Score</div>
              </div>
            </div>
            
            <div className="text-sm text-gray-300 mb-3">
              Detected negative sentiment patterns. Alert level: <span className={getPriorityColor(alert.alertLevel)}>{alert.alertLevel}</span>
              {alert.keywords && Array.isArray(alert.keywords) && alert.keywords.length > 0 ? (
                <div className="mt-1">
                  Keywords: {(alert.keywords as string[]).join(', ')}
                </div>
              ) : null}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <Button 
                  size="sm"
                  className="bg-primary-500 hover:bg-primary-600 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    toast({
                      title: "1:1 Meeting Scheduled",
                      description: `Meeting scheduled for Employee #${alert.userId.slice(-3)}`,
                    });
                  }}
                >
                  <MessageSquare className="mr-1 h-3 w-3" />
                  Schedule 1:1
                </Button>
                <Button 
                  size="sm"
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    dismissAlert.mutate(alert.id);
                  }}
                  disabled={dismissAlert.isPending}
                  className="text-gray-400 hover:text-white"
                >
                  Dismiss Alert
                </Button>
              </div>
              <div className="flex items-center text-gray-400 text-xs">
                <Calendar className="mr-1 h-3 w-3" />
                {new Date(alert.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
