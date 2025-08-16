import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain,
  Zap,
  Shield,
  Coffee,
  Moon,
  Smile,
  Calendar,
  TrendingUp
} from "lucide-react";
import { MetricDetail } from "./metric-detail-panel";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface WellnessIndicatorsProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function WellnessIndicators({ onMetricClick }: WellnessIndicatorsProps) {
  const { toast } = useToast();
  // Mock wellness data
  const wellnessMetrics = [
    { 
      icon: Brain, 
      name: "Mental Health Score", 
      value: 78, 
      status: "good", 
      description: "Overall mental wellness across teams",
      color: "text-green-400",
      bgColor: "bg-green-500/20"
    },
    { 
      icon: Zap, 
      name: "Energy Levels", 
      value: 85, 
      status: "excellent", 
      description: "Team energy and enthusiasm",
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20"
    },
    { 
      icon: Shield, 
      name: "Stress Resilience", 
      value: 72, 
      status: "good", 
      description: "Ability to handle workplace stress",
      color: "text-blue-400",
      bgColor: "bg-blue-500/20"
    },
    { 
      icon: Coffee, 
      name: "Work-Life Balance", 
      value: 66, 
      status: "warning", 
      description: "Balance between work and personal time",
      color: "text-orange-400",
      bgColor: "bg-orange-500/20"
    },
    { 
      icon: Moon, 
      name: "Rest Quality", 
      value: 58, 
      status: "poor", 
      description: "Sleep and recovery indicators",
      color: "text-purple-400",
      bgColor: "bg-purple-500/20"
    },
    { 
      icon: Smile, 
      name: "Job Satisfaction", 
      value: 81, 
      status: "good", 
      description: "Overall job satisfaction rating",
      color: "text-pink-400",
      bgColor: "bg-pink-500/20"
    }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'excellent': return 'bg-sentiment-excellent/20 text-sentiment-excellent';
      case 'good': return 'bg-sentiment-good/20 text-sentiment-good';
      case 'warning': return 'bg-sentiment-neutral/20 text-sentiment-neutral';
      case 'poor': return 'bg-sentiment-poor/20 text-sentiment-poor';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const WellnessGauge = ({ value, max = 100 }: { value: number, max?: number }) => {
    const percentage = (value / max) * 100;
    const circumference = 2 * Math.PI * 30;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 70 70">
          <circle
            cx="35"
            cy="35"
            r="30"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-gray-700"
          />
          <circle
            cx="35"
            cy="35"
            r="30"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className={`transition-all duration-1000 ${
              value >= 80 ? 'text-sentiment-excellent' :
              value >= 60 ? 'text-sentiment-good' :
              value >= 40 ? 'text-sentiment-neutral' :
              'text-sentiment-poor'
            }`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-bold text-sm">{value}</span>
        </div>
      </div>
    );
  };

  return (
    <Card className="glass-dark rounded-2xl p-8 border-0">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Wellness Dashboard</h2>
        <Badge variant="outline" className="bg-blue-500/20 text-blue-400">
          Health Metrics
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wellnessMetrics.map((metric, index) => {
          const IconComponent = metric.icon;
          return (
            <div
              key={index}
              className="bg-gray-800/30 rounded-xl p-4 hover:bg-gray-800/50 transition-colors cursor-pointer"
              onClick={() => onMetricClick && onMetricClick({
                id: `wellness-${index}`,
                category: 'Wellness',
                title: metric.name,
                value: metric.value,
                suffix: '%',
                description: metric.description,
                trend: metric.value >= 75 ? 'up' : metric.value >= 50 ? 'stable' : 'down',
                trendValue: Math.floor(Math.random() * 10) + 1,
                color: metric.color,
                bgColor: metric.bgColor,
                icon: metric.icon,
                details: {
                  historicalData: [
                    { date: 'Jan', value: Math.max(20, metric.value - 5) },
                    { date: 'Feb', value: Math.max(20, metric.value - 2) },
                    { date: 'Mar', value: metric.value }
                  ],
                  breakdown: [
                    { label: 'Current Week', value: metric.value + 5, color: 'bg-green-500' },
                    { label: 'Last Week', value: metric.value, color: 'bg-blue-500' },
                    { label: 'Two Weeks Ago', value: metric.value - 3, color: 'bg-gray-500' }
                  ],
                  insights: [
                    `${metric.name} is currently at ${metric.value}%`,
                    metric.value >= 75 ? 'Performance is excellent' : metric.value >= 50 ? 'Performance is acceptable' : 'Needs attention'
                  ],
                  recommendations: [
                    metric.value < 60 ? 'Implement wellness improvement programs' : 'Maintain current wellness initiatives',
                    'Regular check-ins with affected team members'
                  ],
                  affectedTeams: ['Engineering', 'Design', 'Sales'],
                  timeRange: 'Last 30 days',
                  lastUpdated: 'Today, 2:30 PM'
                }
              })}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${metric.bgColor} p-2 rounded-lg`}>
                  <IconComponent className={`${metric.color} h-5 w-5`} />
                </div>
                <WellnessGauge value={metric.value} />
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-medium text-sm">{metric.name}</h3>
                  <Badge className={getStatusColor(metric.status)}>
                    {metric.status}
                  </Badge>
                </div>
                <p className="text-gray-400 text-xs">{metric.description}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Wellness Action Panel */}
      <div className="mt-6 p-4 bg-gray-800/30 rounded-xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-medium">Wellness Actions</h3>
          <Badge variant="outline" className="bg-green-500/20 text-green-400">
            Recommended
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            size="sm" 
            className="bg-green-500 hover:bg-green-600 text-white"
            onClick={() => {
              toast({
                title: "Wellness Check-in Scheduled",
                description: "Team wellness check-in scheduled for tomorrow",
              });
            }}
          >
            <Calendar className="mr-1 h-3 w-3" />
            Schedule Check-in
          </Button>
          <Button 
            size="sm" 
            variant="ghost" 
            className="text-green-400 hover:text-green-300"
            onClick={() => {
              toast({
                title: "Wellness Resources Shared",
                description: "Mental health resources sent to team",
              });
            }}
          >
            <TrendingUp className="mr-1 h-3 w-3" />
            Share Resources
          </Button>
        </div>
      </div>
    </Card>
  );
}