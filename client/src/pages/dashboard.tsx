import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme-provider";
import { Moon, Sun, ChartLine, Settings, Cog } from "lucide-react";
import { Button } from "@/components/ui/button";
import MetricDetailPanel, { MetricDetail } from "@/components/dashboard/metric-detail-panel";
import OverviewMetrics from "@/components/dashboard/overview-metrics";
import TeamPulseHeatmap from "@/components/dashboard/team-pulse-heatmap";
import SentimentTrends from "@/components/dashboard/sentiment-trends";
import BurnoutAlerts from "@/components/dashboard/burnout-alerts";
import SlackChannels from "@/components/dashboard/slack-channels";
import ActionableInsights from "@/components/dashboard/actionable-insights";
import EngagementIndicators from "@/components/dashboard/engagement-indicators";
import WellnessIndicators from "@/components/dashboard/wellness-indicators";
import RiskIndicators from "@/components/dashboard/risk-indicators";
import ProductivityMetrics from "@/components/dashboard/productivity-metrics";
import RealTimeStatus from "@/components/dashboard/real-time-status";

export default function Dashboard() {
  const { theme, setTheme } = useTheme();
  const [selectedMetric, setSelectedMetric] = useState<MetricDetail | null>(null);

  const handleMetricClick = (metric: MetricDetail) => {
    setSelectedMetric(metric);
  };

  const handleCloseDetail = () => {
    setSelectedMetric(null);
  };

  // WebSocket connection for real-time updates
  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    
    try {
      const socket = new WebSocket(wsUrl);
      
      socket.onopen = () => {
        console.log("Connected to WebSocket");
      };
      
      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        console.log("WebSocket message:", data);
        // Handle real-time updates
        if (data.type === 'dataUpdated') {
          // Trigger data refresh
          window.location.reload();
        }
      };
      
      socket.onclose = () => {
        console.log("Disconnected from WebSocket");
      };
      
      return () => {
        socket.close();
      };
    } catch (error) {
      console.error("WebSocket connection failed:", error);
    }
  }, []);

  return (
    <div className="min-h-screen">
      {/* Theme Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="glass-dark rounded-full p-3 text-white hover:scale-110 transition-all duration-200 dark:glass-dark light:glass"
        >
          {theme === "dark" ? (
            <Moon className="h-5 w-5" />
          ) : (
            <Sun className="h-5 w-5" />
          )}
        </Button>
      </div>

      {/* Header */}
      <header className="glass-dark border-b border-white/10 dark:border-white/10 light:border-black/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-primary-500 to-purple-500 p-2 rounded-xl">
                <ChartLine className="text-white text-xl h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white dark:text-white light:text-gray-900">
                  Employee Engagement Pulse Dashboard
                </h1>
                <p className="text-gray-300 dark:text-gray-300 light:text-gray-600 text-sm">
                  Employee Engagement Analytics
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="glass rounded-full px-4 py-2 flex items-center space-x-2">
                <div className="w-2 h-2 bg-sentiment-excellent rounded-full animate-pulse"></div>
                <span className="text-white dark:text-white light:text-gray-900 text-sm">
                  Live Updates
                </span>
              </div>
              <Button
                variant="ghost"
                className="glass-dark rounded-lg px-4 py-2 text-white dark:text-white light:text-gray-900 hover:scale-105 transition-transform"
              >
                <Cog className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex gap-6">
          {/* Main Dashboard Content */}
          <div className="flex-1 space-y-6 sm:space-y-8">
            {/* Real-time Status Bar */}
            <RealTimeStatus onMetricClick={handleMetricClick} />
        
            {/* Overview Metrics */}
            <OverviewMetrics onMetricClick={handleMetricClick} />

            {/* Enhanced Engagement Indicators */}
            <EngagementIndicators onMetricClick={handleMetricClick} />

            {/* Team Pulse Heatmap */}
            <TeamPulseHeatmap onMetricClick={handleMetricClick} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Sentiment Trends */}
              <SentimentTrends onMetricClick={handleMetricClick} />

              {/* Burnout Alerts */}
              <BurnoutAlerts onMetricClick={handleMetricClick} />
            </div>

            {/* Wellness and Risk Indicators */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <WellnessIndicators onMetricClick={handleMetricClick} />
              <RiskIndicators onMetricClick={handleMetricClick} />
            </div>

            {/* Productivity Metrics */}
            <ProductivityMetrics onMetricClick={handleMetricClick} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Slack Channels */}
              <SlackChannels onMetricClick={handleMetricClick} />

              {/* Actionable Insights */}
              <div className="lg:col-span-2">
                <ActionableInsights onMetricClick={handleMetricClick} />
              </div>
            </div>
          </div>

          {/* Detail Panel */}
          <div className="w-96 flex-shrink-0">
            <div className="sticky top-24">
              <MetricDetailPanel 
                metric={selectedMetric} 
                onClose={handleCloseDetail} 
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
