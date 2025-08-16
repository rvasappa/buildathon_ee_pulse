import { Badge } from "@/components/ui/badge";
import { 
  Wifi,
  Database,
  Activity,
  Users,
  MessageSquare,
  Shield,
  Zap
} from "lucide-react";
import { MetricDetail } from "./metric-detail-panel";

interface RealTimeStatusProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function RealTimeStatus({ onMetricClick }: RealTimeStatusProps) {
  // Mock real-time status data
  const statusItems = [
    {
      icon: Wifi,
      label: "Connection",
      status: "online",
      value: "Active",
      color: "text-sentiment-excellent",
      bgColor: "bg-sentiment-excellent/20"
    },
    {
      icon: Database,
      label: "Data Sync",
      status: "syncing",
      value: "Live",
      color: "text-blue-400",
      bgColor: "bg-blue-500/20"
    },
    {
      icon: Users,
      label: "Active Users",
      status: "active",
      value: "47",
      color: "text-purple-400",
      bgColor: "bg-purple-500/20"
    },
    {
      icon: MessageSquare,
      label: "Messages/min",
      status: "active",
      value: "23",
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/20"
    },
    {
      icon: Shield,
      label: "Security",
      status: "secure",
      value: "Secured",
      color: "text-green-400",
      bgColor: "bg-green-500/20"
    },
    {
      icon: Zap,
      label: "Performance",
      status: "excellent",
      value: "99.2%",
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20"
    }
  ];

  const getStatusIndicator = (status: string) => {
    switch(status) {
      case 'online':
      case 'active':
      case 'excellent':
      case 'secure':
        return <div className="w-2 h-2 bg-sentiment-excellent rounded-full animate-pulse"></div>;
      case 'syncing':
        return <div className="w-2 h-2 bg-blue-400 rounded-full animate-spin"></div>;
      default:
        return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
    }
  };

  return (
    <div className="glass-dark rounded-2xl p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Activity className="h-5 w-5 text-sentiment-excellent animate-pulse" />
          <h3 className="text-white font-medium">System Status</h3>
        </div>
        <Badge variant="outline" className="bg-sentiment-excellent/20 text-sentiment-excellent">
          All Systems Operational
        </Badge>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statusItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div
              key={index}
              className="bg-gray-800/30 rounded-xl p-3 hover:bg-gray-800/50 transition-colors cursor-pointer"
              onClick={() => onMetricClick && onMetricClick({
                id: `status-${index}`,
                category: 'System Status',
                title: item.label,
                value: item.status === 'online' || item.status === 'active' || item.status === 'excellent' || item.status === 'secure' ? 100 : 
                       item.status === 'syncing' ? 85 : 50,
                suffix: item.value.includes('%') ? '%' : '',
                description: `Real-time ${item.label.toLowerCase()} monitoring`,
                trend: 'up' as const,
                trendValue: 2,
                color: item.color,
                bgColor: item.bgColor,
                icon: item.icon,
                details: {
                  historicalData: [
                    { date: '10:00', value: 98 },
                    { date: '10:30', value: 99 },
                    { date: '11:00', value: 100 }
                  ],
                  breakdown: [
                    { label: 'Uptime', value: 99.9, color: 'bg-green-500' },
                    { label: 'Performance', value: 98.5, color: 'bg-blue-500' },
                    { label: 'Reliability', value: 99.2, color: 'bg-purple-500' }
                  ],
                  insights: [
                    `${item.label} is currently ${item.status}`,
                    'System performance is optimal'
                  ],
                  recommendations: [
                    'Continue monitoring system health',
                    'Maintain current infrastructure'
                  ],
                  affectedTeams: ['All Teams'],
                  timeRange: 'Live data',
                  lastUpdated: 'Real-time'
                }
              })}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`${item.bgColor} p-1.5 rounded-lg`}>
                  <IconComponent className={`${item.color} h-3 w-3`} />
                </div>
                {getStatusIndicator(item.status)}
              </div>
              <div className="space-y-1">
                <div className="text-white font-medium text-xs">{item.value}</div>
                <div className="text-gray-400 text-xs">{item.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}