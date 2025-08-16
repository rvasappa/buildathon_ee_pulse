import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Activity,
  Clock,
  MessageCircle,
  TrendingUp,
  TrendingDown,
  Heart,
  Target,
  Users2,
  Timer
} from "lucide-react";
import { DashboardMetrics } from "@shared/schema";
import { MetricDetail } from "./metric-detail-panel";

interface EngagementIndicatorsProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function EngagementIndicators({ onMetricClick }: EngagementIndicatorsProps) {
  const { data: metrics, isLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard/metrics"],
  });

  if (isLoading) {
    return (
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <Card key={i} className="glass-dark rounded-xl p-4 animate-pulse">
            <div className="h-16 bg-gray-700 rounded"></div>
          </Card>
        ))}
      </section>
    );
  }

  // Mock additional engagement data for demonstration
  const engagementData = {
    responseRate: 87,
    collaborationScore: 92,
    workLifeBalance: 78,
    communicationHealth: 85,
    productivityIndex: 89,
    stressLevel: 34,
    satisfactionScore: 81,
    retentionRisk: 12
  };

  const IndicatorCard = ({ 
    icon: Icon, 
    title, 
    value, 
    suffix = "%", 
    trend, 
    trendValue, 
    color,
    bgColor,
    showProgress = true,
    onClick
  }: any) => (
    <Card 
      className="glass-dark rounded-xl p-4 hover:scale-105 transition-all duration-300 border-0 cursor-pointer" 
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`${bgColor} p-2 rounded-lg`}>
          <Icon className={`${color} h-4 w-4`} />
        </div>
        <div className="flex items-center space-x-1">
          {trend === 'up' ? (
            <TrendingUp className="h-3 w-3 text-sentiment-excellent" />
          ) : (
            <TrendingDown className="h-3 w-3 text-sentiment-poor" />
          )}
          <span className={`text-xs ${trend === 'up' ? 'text-sentiment-excellent' : 'text-sentiment-poor'}`}>
            {trendValue}%
          </span>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-lg">{value}{suffix}</span>
          <Badge variant="outline" className="text-xs bg-gray-700/50 border-gray-600">
            {title}
          </Badge>
        </div>
        {showProgress && (
          <Progress value={value} className="h-1.5" />
        )}
      </div>
    </Card>
  );

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Engagement Indicators</h2>
        <Badge variant="outline" className="bg-green-500/20 text-green-400">
          Live Metrics
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <IndicatorCard
          icon={MessageCircle}
          title="Response Rate"
          value={engagementData.responseRate}
          trend="up"
          trendValue={5}
          color="text-blue-400"
          bgColor="bg-blue-500/20"
          onClick={() => onMetricClick && onMetricClick({
            id: 'response-rate',
            category: 'Engagement',
            title: 'Response Rate',
            value: engagementData.responseRate,
            suffix: '%',
            description: 'Rate of employee responses to surveys and communications',
            trend: 'up' as const,
            trendValue: 5,
            color: 'text-blue-400',
            bgColor: 'bg-blue-500/20',
            icon: MessageCircle,
            details: {
              historicalData: [
                { date: 'Jan', value: 82 },
                { date: 'Feb', value: 85 },
                { date: 'Mar', value: 87 }
              ],
              breakdown: [
                { label: 'Daily Check-ins', value: 92, color: 'bg-blue-500' },
                { label: 'Weekly Surveys', value: 85, color: 'bg-blue-400' },
                { label: 'Monthly Reviews', value: 84, color: 'bg-blue-300' }
              ],
              insights: [
                'Response rate has improved by 5% this month',
                'Engineering team shows highest engagement'
              ],
              recommendations: [
                'Continue current communication strategy',
                'Consider extending survey frequency for high-performing teams'
              ],
              affectedTeams: ['Engineering', 'Design', 'Marketing'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        />
        
        <IndicatorCard
          icon={Users2}
          title="Collaboration"
          value={engagementData.collaborationScore}
          trend="up"
          trendValue={8}
          color="text-purple-400"
          bgColor="bg-purple-500/20"
          onClick={() => onMetricClick && onMetricClick({
            id: 'collaboration',
            category: 'Engagement',
            title: 'Collaboration Score',
            value: engagementData.collaborationScore,
            suffix: '%',
            description: 'Cross-team collaboration and teamwork effectiveness',
            trend: 'up' as const,
            trendValue: 8,
            color: 'text-purple-400',
            bgColor: 'bg-purple-500/20',
            icon: Users2,
            details: {
              historicalData: [
                { date: 'Jan', value: 84 },
                { date: 'Feb', value: 88 },
                { date: 'Mar', value: 92 }
              ],
              breakdown: [
                { label: 'Cross-team Projects', value: 95, color: 'bg-purple-500' },
                { label: 'Knowledge Sharing', value: 90, color: 'bg-purple-400' },
                { label: 'Team Activities', value: 91, color: 'bg-purple-300' }
              ],
              insights: [
                'Collaboration metrics show strong upward trend',
                'New project management tools are showing positive impact'
              ],
              recommendations: [
                'Expand successful collaboration practices to other teams',
                'Implement regular cross-team workshops'
              ],
              affectedTeams: ['All Teams'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        />
        
        <IndicatorCard
          icon={Heart}
          title="Work-Life Balance"
          value={engagementData.workLifeBalance}
          trend="down"
          trendValue={2}
          color="text-pink-400"
          bgColor="bg-pink-500/20"
          onClick={() => onMetricClick && onMetricClick({
            id: 'work-life-balance',
            category: 'Engagement',
            title: 'Work-Life Balance',
            value: engagementData.workLifeBalance,
            suffix: '%',
            description: 'Employee satisfaction with work-life balance',
            trend: 'down' as const,
            trendValue: -2,
            color: 'text-pink-400',
            bgColor: 'bg-pink-500/20',
            icon: Heart,
            details: {
              historicalData: [
                { date: 'Jan', value: 80 },
                { date: 'Feb', value: 79 },
                { date: 'Mar', value: 78 }
              ],
              breakdown: [
                { label: 'Flexible Hours', value: 85, color: 'bg-pink-500' },
                { label: 'Remote Work', value: 82, color: 'bg-pink-400' },
                { label: 'Time Off Usage', value: 68, color: 'bg-pink-300' }
              ],
              insights: [
                'Work-life balance scores declining slightly',
                'Increased project deadlines may be contributing factor'
              ],
              recommendations: [
                'Review current workload distribution',
                'Encourage more time off usage',
                'Consider flexible scheduling options'
              ],
              affectedTeams: ['Engineering', 'Sales'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        />
        
        <IndicatorCard
          icon={Activity}
          title="Communication Health"
          value={engagementData.communicationHealth}
          trend="up"
          trendValue={3}
          color="text-green-400"
          bgColor="bg-green-500/20"
          onClick={() => onMetricClick && onMetricClick({
            id: 'communication-health',
            category: 'Engagement',
            title: 'Communication Health',
            value: engagementData.communicationHealth,
            suffix: '%',
            description: 'Quality and effectiveness of team communication',
            trend: 'up' as const,
            trendValue: 3,
            color: 'text-green-400',
            bgColor: 'bg-green-500/20',
            icon: Activity,
            details: {
              historicalData: [
                { date: 'Jan', value: 82 },
                { date: 'Feb', value: 84 },
                { date: 'Mar', value: 85 }
              ],
              breakdown: [
                { label: 'Meeting Effectiveness', value: 88, color: 'bg-green-500' },
                { label: 'Documentation Quality', value: 85, color: 'bg-green-400' },
                { label: 'Feedback Loops', value: 82, color: 'bg-green-300' }
              ],
              insights: [
                'Communication quality steadily improving',
                'New documentation standards showing positive results'
              ],
              recommendations: [
                'Continue improving meeting structures',
                'Expand documentation best practices'
              ],
              affectedTeams: ['Engineering', 'Design', 'Product'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        />
        
        <IndicatorCard
          icon={Target}
          title="Productivity Index"
          value={engagementData.productivityIndex}
          trend="up"
          trendValue={12}
          color="text-orange-400"
          bgColor="bg-orange-500/20"
          onClick={() => onMetricClick && onMetricClick({
            id: 'productivity-index',
            category: 'Engagement',
            title: 'Productivity Index',
            value: engagementData.productivityIndex,
            suffix: '%',
            description: 'Overall team productivity and efficiency metric',
            trend: 'up' as const,
            trendValue: 12,
            color: 'text-orange-400',
            bgColor: 'bg-orange-500/20',
            icon: Target,
            details: {
              historicalData: [
                { date: 'Jan', value: 77 },
                { date: 'Feb', value: 83 },
                { date: 'Mar', value: 89 }
              ],
              breakdown: [
                { label: 'Task Completion Rate', value: 92, color: 'bg-orange-500' },
                { label: 'Quality Metrics', value: 88, color: 'bg-orange-400' },
                { label: 'Time Management', value: 87, color: 'bg-orange-300' }
              ],
              insights: [
                'Significant productivity gains this quarter',
                'New workflow tools are highly effective'
              ],
              recommendations: [
                'Scale successful productivity practices',
                'Provide additional training on new tools'
              ],
              affectedTeams: ['All Teams'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        />
        
        <IndicatorCard
          icon={Timer}
          title="Stress Level"
          value={engagementData.stressLevel}
          trend="down"
          trendValue={7}
          color="text-red-400"
          bgColor="bg-red-500/20"
          onClick={() => onMetricClick && onMetricClick({
            id: 'stress-level',
            category: 'Engagement',
            title: 'Stress Level',
            value: engagementData.stressLevel,
            suffix: '%',
            description: 'Team stress indicators and burnout risk factors',
            trend: 'down' as const,
            trendValue: -7,
            color: 'text-red-400',
            bgColor: 'bg-red-500/20',
            icon: Timer,
            details: {
              historicalData: [
                { date: 'Jan', value: 41 },
                { date: 'Feb', value: 38 },
                { date: 'Mar', value: 34 }
              ],
              breakdown: [
                { label: 'Workload Pressure', value: 40, color: 'bg-red-500' },
                { label: 'Deadline Stress', value: 35, color: 'bg-red-400' },
                { label: 'Communication Issues', value: 27, color: 'bg-red-300' }
              ],
              insights: [
                'Stress levels decreasing - positive trend',
                'Better workload management showing results'
              ],
              recommendations: [
                'Continue stress reduction initiatives',
                'Monitor workload distribution closely'
              ],
              affectedTeams: ['Engineering', 'Sales'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        />
        
        <IndicatorCard
          icon={Heart}
          title="Satisfaction"
          value={engagementData.satisfactionScore}
          trend="up"
          trendValue={4}
          color="text-cyan-400"
          bgColor="bg-cyan-500/20"
          onClick={() => onMetricClick && onMetricClick({
            id: 'satisfaction',
            category: 'Engagement',
            title: 'Job Satisfaction',
            value: engagementData.satisfactionScore,
            suffix: '%',
            description: 'Overall job satisfaction and employee happiness',
            trend: 'up' as const,
            trendValue: 4,
            color: 'text-cyan-400',
            bgColor: 'bg-cyan-500/20',
            icon: Heart,
            details: {
              historicalData: [
                { date: 'Jan', value: 77 },
                { date: 'Feb', value: 79 },
                { date: 'Mar', value: 81 }
              ],
              breakdown: [
                { label: 'Role Satisfaction', value: 85, color: 'bg-cyan-500' },
                { label: 'Management Support', value: 82, color: 'bg-cyan-400' },
                { label: 'Growth Opportunities', value: 76, color: 'bg-cyan-300' }
              ],
              insights: [
                'Job satisfaction steadily improving',
                'Management support initiatives are effective'
              ],
              recommendations: [
                'Expand professional development programs',
                'Continue management training initiatives'
              ],
              affectedTeams: ['All Teams'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        />
        
        <IndicatorCard
          icon={Clock}
          title="Retention Risk"
          value={engagementData.retentionRisk}
          suffix="%"
          trend="down"
          trendValue={3}
          color="text-yellow-400"
          bgColor="bg-yellow-500/20"
          onClick={() => onMetricClick && onMetricClick({
            id: 'retention-risk',
            category: 'Engagement',
            title: 'Retention Risk',
            value: engagementData.retentionRisk,
            suffix: '%',
            description: 'Risk of employee turnover and retention issues',
            trend: 'down' as const,
            trendValue: -3,
            color: 'text-yellow-400',
            bgColor: 'bg-yellow-500/20',
            icon: Clock,
            details: {
              historicalData: [
                { date: 'Jan', value: 15 },
                { date: 'Feb', value: 13 },
                { date: 'Mar', value: 12 }
              ],
              breakdown: [
                { label: 'High Risk', value: 4, color: 'bg-red-500' },
                { label: 'Medium Risk', value: 8, color: 'bg-yellow-500' },
                { label: 'Low Risk', value: 88, color: 'bg-green-500' }
              ],
              insights: [
                'Retention risk decreasing - good progress',
                'Early intervention programs are working'
              ],
              recommendations: [
                'Continue targeted retention programs',
                'Focus on high-risk individuals identified'
              ],
              affectedTeams: ['Sales', 'Customer Support'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        />
      </div>
    </section>
  );
}