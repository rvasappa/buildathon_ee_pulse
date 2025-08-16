import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Smile, Users, AlertTriangle, BarChart3, TrendingUp, Activity, Heart } from "lucide-react";
import { DashboardMetrics } from "@shared/schema";
import { MetricDetail } from "./metric-detail-panel";

interface OverviewMetricsProps {
  onMetricClick?: (metric: MetricDetail) => void;
}

export default function OverviewMetrics({ onMetricClick }: OverviewMetricsProps) {
  const { data: metrics, isLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard/metrics"],
  });

  if (isLoading) {
    return (
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="glass-dark rounded-2xl p-6 animate-pulse">
            <div className="h-20 bg-gray-700 rounded"></div>
          </Card>
        ))}
      </section>
    );
  }

  if (!metrics) {
    return (
      <section className="glass-dark rounded-2xl p-8">
        <p className="text-center text-gray-400">Failed to load metrics</p>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Executive Overview</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm">
            <Activity className="h-4 w-4 text-sentiment-excellent animate-pulse" />
            <span className="text-white">Real-time Monitoring</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Overall Sentiment */}
        <Card 
          className="glass-dark rounded-2xl p-6 hover:scale-105 transition-all duration-300 border-0 relative overflow-hidden cursor-pointer"
          onClick={() => onMetricClick && onMetricClick({
            id: 'overall-sentiment',
            category: 'Executive Overview',
            title: 'Overall Sentiment',
            value: metrics.overallSentiment,
            suffix: '%',
            description: 'Company-wide employee sentiment analysis',
            trend: 'up' as const,
            trendValue: metrics.sentimentTrend,
            color: 'text-sentiment-excellent',
            bgColor: 'bg-sentiment-excellent/20',
            icon: Smile,
            details: {
              historicalData: [
                { date: 'Week 1', value: metrics.overallSentiment - 8 },
                { date: 'Week 2', value: metrics.overallSentiment - 4 },
                { date: 'Week 3', value: metrics.overallSentiment }
              ],
              breakdown: [
                { label: 'Positive Sentiment', value: 70, color: 'bg-green-500' },
                { label: 'Neutral Sentiment', value: 25, color: 'bg-yellow-500' },
                { label: 'Negative Sentiment', value: 5, color: 'bg-red-500' }
              ],
              insights: [
                'Overall company sentiment is trending positively',
                'Engineering and Design teams show highest satisfaction'
              ],
              recommendations: [
                'Continue current engagement initiatives',
                'Focus on supporting lower-performing teams'
              ],
              affectedTeams: ['All Teams'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-sentiment-excellent/5 to-transparent"></div>
          <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-sentiment-excellent/20 p-3 rounded-xl">
            <Smile className="text-sentiment-excellent text-xl h-6 w-6" />
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">
              {metrics.overallSentiment}%
            </div>
            <div className="text-sentiment-excellent text-sm">
              +{metrics.sentimentTrend}% this week
            </div>
          </div>
        </div>
            <h3 className="text-white font-medium">Overall Sentiment</h3>
            <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
              <div 
                className="bg-gradient-to-r from-sentiment-excellent to-sentiment-good h-2 rounded-full transition-all duration-1000"
                style={{ width: `${metrics.overallSentiment}%` }}
              ></div>
            </div>
          </div>
        </Card>

        {/* Active Employees */}
        <Card 
          className="glass-dark rounded-2xl p-6 hover:scale-105 transition-all duration-300 border-0 relative overflow-hidden cursor-pointer"
          onClick={() => onMetricClick && onMetricClick({
            id: 'active-employees',
            category: 'Executive Overview',
            title: 'Active Employees',
            value: metrics.activeEmployees,
            suffix: '',
            description: 'Number of employees actively monitored across channels',
            trend: 'up' as const,
            trendValue: 3,
            color: 'text-primary-500',
            bgColor: 'bg-primary-500/20',
            icon: Users,
            details: {
              historicalData: [
                { date: 'Week 1', value: metrics.activeEmployees - 5 },
                { date: 'Week 2', value: metrics.activeEmployees - 2 },
                { date: 'Week 3', value: metrics.activeEmployees }
              ],
              breakdown: [
                { label: 'Engineering', value: 40, color: 'bg-blue-500' },
                { label: 'Design', value: 25, color: 'bg-purple-500' },
                { label: 'Sales', value: 35, color: 'bg-green-500' }
              ],
              insights: [
                'Employee participation is increasing',
                'All monitored employees are actively engaged'
              ],
              recommendations: [
                'Continue encouraging participation',
                'Expand monitoring to additional channels'
              ],
              affectedTeams: ['All Teams'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-transparent"></div>
          <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-primary-500/20 p-3 rounded-xl">
            <Users className="text-primary-500 text-xl h-6 w-6" />
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">
              {metrics.activeEmployees}
            </div>
            <div className="text-primary-400 text-sm">Active this week</div>
          </div>
        </div>
            <h3 className="text-white font-medium">Monitored Employees</h3>
            <div className="flex items-center space-x-2 mt-2">
              <Heart className="h-3 w-3 text-primary-400" />
              <span className="text-gray-400 text-sm">Across monitored channels</span>
            </div>
          </div>
        </Card>

        {/* Burnout Alerts */}
        <Card 
          className="glass-dark rounded-2xl p-6 hover:scale-105 transition-all duration-300 border-0 relative overflow-hidden cursor-pointer"
          onClick={() => onMetricClick && onMetricClick({
            id: 'burnout-alerts',
            category: 'Executive Overview',
            title: 'Burnout Alerts',
            value: metrics.burnoutAlerts,
            suffix: '',
            description: 'Number of employees showing burnout risk indicators',
            trend: 'down' as const,
            trendValue: -2,
            color: 'text-sentiment-poor',
            bgColor: 'bg-sentiment-poor/20',
            icon: AlertTriangle,
            details: {
              historicalData: [
                { date: 'Week 1', value: metrics.burnoutAlerts + 3 },
                { date: 'Week 2', value: metrics.burnoutAlerts + 1 },
                { date: 'Week 3', value: metrics.burnoutAlerts }
              ],
              breakdown: [
                { label: 'High Risk', value: 2, color: 'bg-red-500' },
                { label: 'Medium Risk', value: 3, color: 'bg-yellow-500' },
                { label: 'Monitoring', value: 8, color: 'bg-blue-500' }
              ],
              insights: [
                'Burnout alerts decreasing - positive trend',
                'Early intervention programs are effective'
              ],
              recommendations: [
                'Continue burnout prevention initiatives',
                'Provide additional support to high-risk individuals'
              ],
              affectedTeams: ['Engineering', 'Sales'],
              timeRange: 'Last 30 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-sentiment-poor/5 to-transparent"></div>
          <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-sentiment-poor/20 p-3 rounded-xl">
            <AlertTriangle className="text-sentiment-poor text-xl h-6 w-6" />
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">
              {metrics.burnoutAlerts}
            </div>
            <div className="text-sentiment-poor text-sm">Requires attention</div>
          </div>
        </div>
            <h3 className="text-white font-medium">Burnout Alerts</h3>
            <div className="flex items-center space-x-2 mt-2">
              <div className={`w-2 h-2 rounded-full ${
                metrics.burnoutAlerts > 5 ? 'bg-sentiment-critical animate-pulse' :
                metrics.burnoutAlerts > 0 ? 'bg-sentiment-poor' : 'bg-sentiment-good'
              }`}></div>
              <span className="text-gray-400 text-sm">Active monitoring</span>
            </div>
          </div>
        </Card>

        {/* Weekly Activity */}
        <Card 
          className="glass-dark rounded-2xl p-6 hover:scale-105 transition-all duration-300 border-0 relative overflow-hidden cursor-pointer"
          onClick={() => onMetricClick && onMetricClick({
            id: 'weekly-activity',
            category: 'Executive Overview',
            title: 'Weekly Activity',
            value: Math.round(metrics.weeklyMessages / 100),
            suffix: 'k messages',
            description: 'Total messages analyzed for sentiment this week',
            trend: 'up' as const,
            trendValue: 15,
            color: 'text-purple-500',
            bgColor: 'bg-purple-500/20',
            icon: BarChart3,
            details: {
              historicalData: [
                { date: 'Week 1', value: Math.round((metrics.weeklyMessages - 500) / 100) },
                { date: 'Week 2', value: Math.round((metrics.weeklyMessages - 200) / 100) },
                { date: 'Week 3', value: Math.round(metrics.weeklyMessages / 100) }
              ],
              breakdown: [
                { label: 'Slack Messages', value: 85, color: 'bg-purple-500' },
                { label: 'Direct Messages', value: 10, color: 'bg-blue-500' },
                { label: 'Channel Messages', value: 75, color: 'bg-green-500' }
              ],
              insights: [
                'Message volume increasing steadily',
                'Higher engagement across all channels'
              ],
              recommendations: [
                'Monitor for communication overload',
                'Ensure quality over quantity in communications'
              ],
              affectedTeams: ['All Teams'],
              timeRange: 'Last 7 days',
              lastUpdated: 'Today, 2:30 PM'
            }
          })}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent"></div>
          <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-purple-500/20 p-3 rounded-xl">
            <BarChart3 className="text-purple-500 text-xl h-6 w-6" />
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">
              {metrics.weeklyMessages.toLocaleString()}
            </div>
            <div className="text-purple-400 text-sm">Messages analyzed</div>
          </div>
        </div>
            <h3 className="text-white font-medium">Weekly Activity</h3>
            <div className="flex items-center space-x-2 mt-2">
              <TrendingUp className="h-3 w-3 text-purple-400" />
              <span className="text-gray-400 text-sm">Sentiment processing</span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
