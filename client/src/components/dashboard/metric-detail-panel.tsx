import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { X, TrendingUp, TrendingDown, Calendar, Users, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface MetricDetail {
  id: string;
  category: string;
  title: string;
  value: number;
  suffix?: string;
  description: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  color: string;
  bgColor: string;
  icon: any;
  details?: {
    historicalData?: Array<{ date: string; value: number }>;
    breakdown?: Array<{ label: string; value: number; color: string }>;
    insights?: string[];
    recommendations?: string[];
    affectedTeams?: string[];
    timeRange?: string;
    lastUpdated?: string;
  };
}

interface MetricDetailPanelProps {
  metric: MetricDetail | null;
  onClose: () => void;
}

export default function MetricDetailPanel({ metric, onClose }: MetricDetailPanelProps) {
  if (!metric) {
    return (
      <div className="w-96 glass-dark rounded-2xl p-8 border-0">
        <div className="text-center text-gray-400">
          <Target className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-medium text-white mb-2">Select a Metric</h3>
          <p className="text-sm">Click on any dashboard component to view detailed analytics</p>
        </div>
      </div>
    );
  }

  const IconComponent = metric.icon;

  return (
    <div className="w-96 glass-dark rounded-2xl border-0 max-h-screen overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 glass-dark p-6 pb-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`${metric.bgColor} p-2 rounded-lg`}>
              <IconComponent className={`${metric.color} h-5 w-5`} />
            </div>
            <div>
              <Badge variant="outline" className="text-xs mb-1">
                {metric.category}
              </Badge>
              <h2 className="text-white font-bold text-lg">{metric.title}</h2>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Main Metric */}
        <div className="flex items-center justify-between">
          <div className="text-3xl font-bold text-white">
            {metric.value}{metric.suffix || '%'}
          </div>
          <div className="flex items-center space-x-2">
            {metric.trend === 'up' ? (
              <TrendingUp className="h-4 w-4 text-sentiment-excellent" />
            ) : metric.trend === 'down' ? (
              <TrendingDown className="h-4 w-4 text-sentiment-poor" />
            ) : (
              <div className="w-4 h-4 text-gray-400">→</div>
            )}
            <span className={`text-sm ${
              metric.trend === 'up' ? 'text-sentiment-excellent' : 
              metric.trend === 'down' ? 'text-sentiment-poor' : 
              'text-gray-400'
            }`}>
              {metric.trendValue > 0 ? '+' : ''}{metric.trendValue}%
            </span>
          </div>
        </div>
        
        <Progress value={metric.value} className="h-2 mt-3" />
        <p className="text-gray-300 text-sm mt-2">{metric.description}</p>
      </div>

      {/* Details Content */}
      <div className="p-6 space-y-6">
        {/* Historical Trend */}
        {metric.details?.historicalData && (
          <div>
            <h3 className="text-white font-medium mb-3 flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Historical Trend
            </h3>
            <div className="bg-gray-800/30 rounded-xl p-4">
              <div className="grid grid-cols-4 gap-2 text-xs">
                {metric.details.historicalData.slice(-8).map((point, index) => (
                  <div key={index} className="text-center">
                    <div className="text-gray-400 mb-1">{point.date}</div>
                    <div className="text-white font-bold">{point.value}%</div>
                    <div className={`h-2 rounded-full ${
                      point.value >= 80 ? 'bg-sentiment-excellent' :
                      point.value >= 60 ? 'bg-sentiment-good' :
                      point.value >= 40 ? 'bg-sentiment-neutral' :
                      'bg-sentiment-poor'
                    }`} style={{ height: `${Math.max(point.value / 5, 8)}px` }}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Breakdown */}
        {metric.details?.breakdown && (
          <div>
            <h3 className="text-white font-medium mb-3">Breakdown</h3>
            <div className="space-y-3">
              {metric.details.breakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-gray-300 text-sm">{item.label}</span>
                  </div>
                  <span className="text-white font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Affected Teams */}
        {metric.details?.affectedTeams && (
          <div>
            <h3 className="text-white font-medium mb-3 flex items-center">
              <Users className="h-4 w-4 mr-2" />
              Affected Teams
            </h3>
            <div className="flex flex-wrap gap-2">
              {metric.details.affectedTeams.map((team, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {team}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Insights */}
        {metric.details?.insights && (
          <div>
            <h3 className="text-white font-medium mb-3">Key Insights</h3>
            <div className="space-y-2">
              {metric.details.insights.map((insight, index) => (
                <div key={index} className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                  <p className="text-blue-200 text-sm">{insight}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {metric.details?.recommendations && (
          <div>
            <h3 className="text-white font-medium mb-3">Recommendations</h3>
            <div className="space-y-2">
              {metric.details.recommendations.map((rec, index) => (
                <div key={index} className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                  <p className="text-green-200 text-sm">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Metadata */}
        <div className="text-xs text-gray-400 pt-4 border-t border-gray-700">
          {metric.details?.timeRange && (
            <div className="mb-1">Time Range: {metric.details.timeRange}</div>
          )}
          {metric.details?.lastUpdated && (
            <div>Last Updated: {metric.details.lastUpdated}</div>
          )}
        </div>
      </div>
    </div>
  );
}