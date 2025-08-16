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

export default function EngagementIndicators() {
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
    showProgress = true
  }: any) => (
    <Card className="glass-dark rounded-xl p-4 hover:scale-105 transition-all duration-300 border-0">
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
        />
        
        <IndicatorCard
          icon={Users2}
          title="Collaboration"
          value={engagementData.collaborationScore}
          trend="up"
          trendValue={8}
          color="text-purple-400"
          bgColor="bg-purple-500/20"
        />
        
        <IndicatorCard
          icon={Heart}
          title="Work-Life Balance"
          value={engagementData.workLifeBalance}
          trend="down"
          trendValue={2}
          color="text-pink-400"
          bgColor="bg-pink-500/20"
        />
        
        <IndicatorCard
          icon={Activity}
          title="Communication Health"
          value={engagementData.communicationHealth}
          trend="up"
          trendValue={3}
          color="text-green-400"
          bgColor="bg-green-500/20"
        />
        
        <IndicatorCard
          icon={Target}
          title="Productivity Index"
          value={engagementData.productivityIndex}
          trend="up"
          trendValue={12}
          color="text-orange-400"
          bgColor="bg-orange-500/20"
        />
        
        <IndicatorCard
          icon={Timer}
          title="Stress Level"
          value={engagementData.stressLevel}
          trend="down"
          trendValue={7}
          color="text-red-400"
          bgColor="bg-red-500/20"
        />
        
        <IndicatorCard
          icon={Heart}
          title="Satisfaction"
          value={engagementData.satisfactionScore}
          trend="up"
          trendValue={4}
          color="text-cyan-400"
          bgColor="bg-cyan-500/20"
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
        />
      </div>
    </section>
  );
}