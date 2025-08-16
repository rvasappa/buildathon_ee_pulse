import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { HeatmapData } from "@shared/schema";

export default function TeamPulseHeatmap() {
  const { data: heatmapData, isLoading } = useQuery<HeatmapData[]>({
    queryKey: ["/api/dashboard/heatmap"],
  });

  if (isLoading) {
    return (
      <section className="glass-dark rounded-2xl p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-700 rounded w-1/3 mb-6"></div>
          <div className="h-64 bg-gray-700 rounded"></div>
        </div>
      </section>
    );
  }

  if (!heatmapData || heatmapData.length === 0) {
    return (
      <section className="glass-dark rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Team Pulse Heatmap</h2>
        <p className="text-center text-gray-400">
          No data available. Add Slack channels and start collecting sentiment data.
        </p>
      </section>
    );
  }

  const getSentimentColor = (score: number): string => {
    if (score >= 80) return "bg-sentiment-excellent";
    if (score >= 60) return "bg-sentiment-good";
    if (score >= 40) return "bg-sentiment-neutral";
    if (score >= 20) return "bg-sentiment-poor";
    return "bg-sentiment-critical";
  };

  const getDayOfWeek = (dayIndex: number): string => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days[dayIndex] || "";
  };

  const getWeekDays = (): string[] => {
    const today = new Date();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date(today);
      day.setDate(today.getDate() - i);
      days.push(day.toISOString().split('T')[0]);
    }
    return days;
  };

  const weekDays = getWeekDays();

  return (
    <section className="glass-dark rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Team Pulse Heatmap</h2>
          <p className="text-gray-400">Real-time sentiment overview across teams</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 bg-sentiment-excellent rounded"></div>
            <span className="text-gray-300">Excellent</span>
            <div className="w-3 h-3 bg-sentiment-good rounded ml-4"></div>
            <span className="text-gray-300">Good</span>
            <div className="w-3 h-3 bg-sentiment-neutral rounded ml-4"></div>
            <span className="text-gray-300">Neutral</span>
            <div className="w-3 h-3 bg-sentiment-poor rounded ml-4"></div>
            <span className="text-gray-300">Poor</span>
            <div className="w-3 h-3 bg-sentiment-critical rounded ml-4"></div>
            <span className="text-gray-300">Critical</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-8 gap-1 mb-6">
        <div className="text-center text-gray-400 text-sm font-medium py-2">Team</div>
        {weekDays.map((_, index) => (
          <div key={index} className="text-center text-gray-400 text-sm font-medium py-2">
            {getDayOfWeek(index)}
          </div>
        ))}
        <div className="text-center text-gray-400 text-sm font-medium py-2">Avg</div>

        {heatmapData.map((team) => (
          <>
            <div key={`${team.teamId}-label`} className="text-white font-medium py-3 px-2 text-sm">
              {team.teamName}
            </div>
            {weekDays.map((date, dayIndex) => {
              const score = team.dailyScores[date] || 50;
              return (
                <div
                  key={`${team.teamId}-${dayIndex}`}
                  className={`heatmap-cell ${getSentimentColor(score)} rounded-lg p-3 cursor-pointer transition-all duration-300 hover:scale-110 hover:z-10`}
                  title={`${team.teamName} - ${getDayOfWeek(dayIndex)}: ${score}% sentiment`}
                >
                  <div className="text-white text-xs font-bold">{score}%</div>
                </div>
              );
            })}
            <div
              key={`${team.teamId}-avg`}
              className={`heatmap-cell ${getSentimentColor(team.weeklyAverage)} rounded-lg p-3 font-bold`}
            >
              <div className="text-white text-xs font-bold">{team.weeklyAverage}%</div>
            </div>
          </>
        ))}
      </div>
    </section>
  );
}
