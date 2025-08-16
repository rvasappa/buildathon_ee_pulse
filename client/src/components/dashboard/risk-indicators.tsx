import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  AlertTriangle,
  Shield,
  TrendingDown,
  Users,
  Clock,
  Target,
  GraduationCap
} from "lucide-react";
import { MetricDetail } from "./metric-detail-panel";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface RiskIndicatorsProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function RiskIndicators({ onMetricClick }: RiskIndicatorsProps) {
  const { toast } = useToast();
  // Mock risk assessment data
  const riskMetrics = [
    {
      category: "Burnout Risk",
      level: "Medium",
      percentage: 35,
      affected: 8,
      description: "Team members showing signs of burnout",
      color: "text-orange-400",
      bgColor: "bg-orange-500/20",
      icon: AlertTriangle,
      trend: "stable"
    },
    {
      category: "Turnover Risk", 
      level: "Low",
      percentage: 15,
      affected: 3,
      description: "Risk of voluntary departures",
      color: "text-green-400",
      bgColor: "bg-green-500/20",
      icon: TrendingDown,
      trend: "down"
    },
    {
      category: "Engagement Risk",
      level: "High",
      percentage: 62,
      affected: 14,
      description: "Declining engagement patterns",
      color: "text-red-400",
      bgColor: "bg-red-500/20",
      icon: Users,
      trend: "up"
    },
    {
      category: "Performance Risk",
      level: "Low",
      percentage: 22,
      affected: 5,
      description: "Performance decline indicators",
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
      icon: Target,
      trend: "down"
    },
    {
      category: "Communication Risk",
      level: "Medium",
      percentage: 28,
      affected: 6,
      description: "Poor communication patterns",
      color: "text-purple-400",
      bgColor: "bg-purple-500/20",
      icon: Clock,
      trend: "stable"
    },
    {
      category: "Team Cohesion Risk",
      level: "Low",
      percentage: 18,
      affected: 4,
      description: "Team relationship strain",
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/20",
      icon: Shield,
      trend: "down"
    }
  ];

  const getRiskColor = (level: string) => {
    switch(level.toLowerCase()) {
      case 'high': return 'bg-sentiment-critical/20 text-sentiment-critical';
      case 'medium': return 'bg-sentiment-poor/20 text-sentiment-poor';
      case 'low': return 'bg-sentiment-good/20 text-sentiment-good';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      case 'stable': return '→';
      default: return '→';
    }
  };

  return (
    <Card className="glass-dark rounded-2xl p-8 border-0">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Risk Assessment</h2>
        <Badge variant="outline" className="bg-red-500/20 text-red-400">
          Risk Analysis
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {riskMetrics.map((risk, index) => {
          const IconComponent = risk.icon;
          return (
            <div
              key={index}
              className="bg-gray-800/30 rounded-xl p-4 hover:scale-102 transition-transform border border-gray-700 cursor-pointer"
              onClick={() => onMetricClick && onMetricClick({
                id: `risk-${index}`,
                category: 'Risk Assessment',
                title: risk.category,
                value: risk.percentage,
                suffix: '%',
                description: risk.description,
                trend: risk.trend as 'up' | 'down' | 'stable',
                trendValue: Math.floor(Math.random() * 8) + 1,
                color: risk.color,
                bgColor: risk.bgColor,
                icon: risk.icon,
                details: {
                  historicalData: [
                    { date: 'Jan', value: Math.max(5, risk.percentage - 3) },
                    { date: 'Feb', value: Math.max(5, risk.percentage - 1) },
                    { date: 'Mar', value: risk.percentage }
                  ],
                  breakdown: [
                    { label: 'High Risk', value: Math.floor(risk.percentage * 0.3), color: 'bg-red-500' },
                    { label: 'Medium Risk', value: Math.floor(risk.percentage * 0.4), color: 'bg-yellow-500' },
                    { label: 'Low Risk', value: Math.floor(risk.percentage * 0.3), color: 'bg-green-500' }
                  ],
                  insights: [
                    `${risk.category} risk level is ${risk.level.toLowerCase()}`,
                    `${risk.affected} team members are currently affected`
                  ],
                  recommendations: [
                    risk.level === 'High' ? 'Immediate action required' : 'Continue monitoring',
                    'Implement targeted intervention programs'
                  ],
                  affectedTeams: ['Engineering', 'Sales', 'Support'],
                  timeRange: 'Last 30 days',
                  lastUpdated: 'Today, 2:30 PM'
                }
              })}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`${risk.bgColor} p-2 rounded-lg`}>
                  <IconComponent className={`${risk.color} h-4 w-4`} />
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-400">{getTrendIcon(risk.trend)}</span>
                  <Badge className={getRiskColor(risk.level)}>
                    {risk.level}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h3 className="text-white font-medium text-sm mb-1">{risk.category}</h3>
                  <p className="text-gray-400 text-xs">{risk.description}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300">Risk Level</span>
                    <span className="text-white font-bold">{risk.percentage}%</span>
                  </div>
                  <Progress value={risk.percentage} className="h-1.5" />
                  <div className="text-xs text-gray-400">
                    {risk.affected} team members affected
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Risk Summary */}
      <div className="mt-6 p-4 bg-gray-800/30 rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-medium">Overall Risk Score</h3>
            <p className="text-gray-400 text-sm">Composite risk assessment</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-sentiment-neutral">30%</div>
            <Badge className="bg-sentiment-neutral/20 text-sentiment-neutral mt-1">
              Moderate
            </Badge>
          </div>
        </div>
        <div className="flex space-x-2 pt-2">
          <Button 
            size="sm" 
            className="bg-blue-500 hover:bg-blue-600 text-white"
            onClick={() => {
              toast({
                title: "Training Session Scheduled",
                description: "Team wellness training scheduled for next week",
              });
            }}
          >
            <GraduationCap className="mr-1 h-3 w-3" />
            Schedule Team Training
          </Button>
          <Button 
            size="sm" 
            variant="ghost" 
            className="text-gray-400 hover:text-white"
            onClick={() => {
              toast({
                title: "Risk Report Generated",
                description: "Detailed risk analysis report has been created",
              });
            }}
          >
            Generate Report
          </Button>
        </div>
      </div>
    </Card>
  );
}