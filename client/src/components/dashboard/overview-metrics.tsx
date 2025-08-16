import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Smile, Users, AlertTriangle, BarChart3 } from "lucide-react";
import { DashboardMetrics } from "@shared/schema";

export default function OverviewMetrics() {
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
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Overall Sentiment */}
      <Card className="glass-dark rounded-2xl p-6 hover:scale-105 transition-all duration-300 border-0">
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
      </Card>

      {/* Active Employees */}
      <Card className="glass-dark rounded-2xl p-6 hover:scale-105 transition-all duration-300 border-0">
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
        <div className="text-gray-400 text-sm mt-2">Across monitored channels</div>
      </Card>

      {/* Burnout Alerts */}
      <Card className="glass-dark rounded-2xl p-6 hover:scale-105 transition-all duration-300 border-0">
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
        <div className="text-gray-400 text-sm mt-2">Active monitoring</div>
      </Card>

      {/* Weekly Activity */}
      <Card className="glass-dark rounded-2xl p-6 hover:scale-105 transition-all duration-300 border-0">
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
        <div className="text-gray-400 text-sm mt-2">Sentiment processing</div>
      </Card>
    </section>
  );
}
