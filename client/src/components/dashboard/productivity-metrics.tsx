import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap,
  Clock,
  Target,
  TrendingUp,
  CheckCircle,
  Calendar
} from "lucide-react";
import { MetricDetail } from "./metric-detail-panel";

interface ProductivityMetricsProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function ProductivityMetrics({ onMetricClick }: ProductivityMetricsProps) {
  // Mock productivity data
  const productivityData = {
    teamVelocity: 87,
    taskCompletion: 92,
    responseTime: 23, // minutes
    meetingEfficiency: 76,
    goalAchievement: 89,
    innovationIndex: 73
  };

  const MetricGauge = ({ 
    value, 
    max = 100, 
    size = 60,
    strokeWidth = 4 
  }: { 
    value: number, 
    max?: number, 
    size?: number,
    strokeWidth?: number 
  }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const percentage = (value / max) * 100;
    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-gray-700"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={strokeDasharray}
            className={`transition-all duration-1000 ${
              value >= 85 ? 'text-sentiment-excellent' :
              value >= 70 ? 'text-sentiment-good' :
              value >= 50 ? 'text-sentiment-neutral' :
              'text-sentiment-poor'
            }`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-white font-bold text-sm">{value}</span>
          <span className="text-gray-400 text-xs">%</span>
        </div>
      </div>
    );
  };

  const metrics = [
    {
      name: "Team Velocity",
      value: productivityData.teamVelocity,
      description: "Sprint completion rate",
      icon: Zap,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20",
      trend: "+12%"
    },
    {
      name: "Task Completion", 
      value: productivityData.taskCompletion,
      description: "On-time delivery rate",
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-500/20",
      trend: "+8%"
    },
    {
      name: "Response Time",
      value: 100 - Math.min((productivityData.responseTime / 60) * 100, 100), // Convert to efficiency score
      description: "Avg response: 23 min",
      icon: Clock,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
      trend: "-5%"
    },
    {
      name: "Meeting Efficiency",
      value: productivityData.meetingEfficiency,
      description: "Productive meeting time",
      icon: Calendar,
      color: "text-purple-400",
      bgColor: "bg-purple-500/20",
      trend: "+15%"
    },
    {
      name: "Goal Achievement",
      value: productivityData.goalAchievement,
      description: "Quarterly targets met",
      icon: Target,
      color: "text-orange-400",
      bgColor: "bg-orange-500/20",
      trend: "+20%"
    },
    {
      name: "Innovation Index",
      value: productivityData.innovationIndex,
      description: "Creative output score",
      icon: TrendingUp,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/20",
      trend: "+7%"
    }
  ];

  return (
    <Card className="glass-dark rounded-2xl p-8 border-0">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Productivity Metrics</h2>
        <Badge variant="outline" className="bg-purple-500/20 text-purple-400">
          Performance
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon;
          return (
            <div
              key={index}
              className="bg-gray-800/30 rounded-xl p-4 hover:bg-gray-800/50 transition-all duration-300 cursor-pointer"
              onClick={() => onMetricClick && onMetricClick({
                id: `productivity-${index}`,
                category: 'Productivity',
                title: metric.name,
                value: metric.value,
                suffix: '%',
                description: metric.description,
                trend: metric.trend.includes('+') ? 'up' : 'down',
                trendValue: parseInt(metric.trend.replace(/[^0-9]/g, '')) || 0,
                color: metric.color,
                bgColor: metric.bgColor,
                icon: metric.icon,
                details: {
                  historicalData: [
                    { date: 'Jan', value: Math.max(30, metric.value - 8) },
                    { date: 'Feb', value: Math.max(30, metric.value - 4) },
                    { date: 'Mar', value: metric.value }
                  ],
                  breakdown: [
                    { label: 'This Week', value: metric.value + 2, color: 'bg-green-500' },
                    { label: 'Last Week', value: metric.value, color: 'bg-blue-500' },
                    { label: 'Two Weeks Ago', value: metric.value - 4, color: 'bg-gray-500' }
                  ],
                  insights: [
                    `${metric.name} is performing at ${metric.value}%`,
                    `Trending ${metric.trend.includes('+') ? 'upward' : 'downward'} by ${metric.trend}`
                  ],
                  recommendations: [
                    metric.value >= 85 ? 'Maintain current excellence' : 'Focus on improvement strategies',
                    'Continue tracking key performance indicators'
                  ],
                  affectedTeams: ['Engineering', 'Product', 'Design'],
                  timeRange: 'Last 30 days',
                  lastUpdated: 'Today, 2:30 PM'
                }
              })}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${metric.bgColor} p-2 rounded-lg`}>
                  <IconComponent className={`${metric.color} h-4 w-4`} />
                </div>
                <MetricGauge value={metric.value} size={50} strokeWidth={3} />
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-medium text-sm">{metric.name}</h3>
                  <Badge variant="outline" className="text-xs bg-sentiment-good/20 text-sentiment-good">
                    {metric.trend}
                  </Badge>
                </div>
                <p className="text-gray-400 text-xs">{metric.description}</p>
                
                <div className="flex items-center justify-between pt-2">
                  <div className="w-full bg-gray-700 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-1000 ${
                        metric.value >= 85 ? 'bg-sentiment-excellent' :
                        metric.value >= 70 ? 'bg-sentiment-good' :
                        metric.value >= 50 ? 'bg-sentiment-neutral' :
                        'bg-sentiment-poor'
                      }`}
                      style={{ width: `${metric.value}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Productivity Summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-green-500/20 to-transparent p-4 rounded-xl border border-green-500/20">
          <div className="text-sentiment-excellent text-2xl font-bold">89%</div>
          <div className="text-white text-sm">Overall Productivity</div>
          <div className="text-green-300 text-xs">+12% from last week</div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500/20 to-transparent p-4 rounded-xl border border-blue-500/20">
          <div className="text-blue-400 text-2xl font-bold">23 min</div>
          <div className="text-white text-sm">Avg Response Time</div>
          <div className="text-blue-300 text-xs">5 min faster than average</div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500/20 to-transparent p-4 rounded-xl border border-purple-500/20">
          <div className="text-purple-400 text-2xl font-bold">96%</div>
          <div className="text-white text-sm">Quality Score</div>
          <div className="text-purple-300 text-xs">Exceeds benchmark</div>
        </div>
      </div>
    </Card>
  );
}