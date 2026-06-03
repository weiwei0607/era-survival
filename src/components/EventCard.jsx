import { useEffect } from 'react';
import StatsBar from './StatsBar.jsx';

export default function EventCard({ event, eventIndex, gameState, onChoose, isLoading }) {
  const { stats, faction } = gameState;

  useEffect(() => {
    function handleKeyDown(e) {
      if (isLoading) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= event.choices.length) {
        e.preventDefault();
        onChoose(event.choices[num - 1]);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, onChoose, isLoading]);

  return (
    <div className="min-h-screen p-6 animate-fade-in">
      <div className="max-w-sm mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] text-[#6b5e50] font-bold tracking-wider">
            事件 {eventIndex + 1} / 5
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#251e18] text-[#a89880]">
            {faction.name}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-[#251e18] rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-[#c9a84c] rounded-full transition-all duration-500"
            style={{ width: `${((eventIndex + 1) / 5) * 100}%` }}
          />
        </div>

        {/* Event text */}
        <div className="mb-5 p-5 rounded-2xl bg-[#2d2420] border border-[#3d3228]">
          <h2 className="text-xl font-black text-[#c9a84c] mb-3">{event.title}</h2>
          <p className="text-sm text-[#a89880] leading-relaxed">{event.desc}</p>
        </div>

        {/* Stats */}
        <div className="mb-5">
          <StatsBar stats={stats} animate />
        </div>

        {/* Choices */}
        <div className="space-y-2.5">
          {event.choices.map((c, i) => (
            <button
              key={i}
              disabled={isLoading}
              onClick={() => onChoose(c)}
              className="w-full p-4 rounded-xl bg-[#251e18] border border-[#3d3228] text-left hover:border-[#c9a84c]/50 hover:bg-[#2d2420] transition-all group disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#3d3228] text-[#a89880] text-xs font-bold flex items-center justify-center shrink-0 group-hover:bg-[#c9a84c] group-hover:text-[#1a1410] transition-colors">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-[#e8dcc8] text-sm mb-1">{c.label}</h4>
                  <p className="text-xs text-[#a89880] mb-2">{c.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(c.delta).map(([k, v]) => {
                      if (v === 0) return null;
                      const isPos = v > 0;
                      return (
                        <span
                          key={k}
                          className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                            isPos ? 'bg-[#6a6]/20 text-[#6a6]' : 'bg-[#c44]/20 text-[#c44]'
                          }`}
                        >
                          {k} {isPos ? '+' : ''}{v}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Keyboard hint */}
        <p className="mt-4 text-center text-[10px] text-[#6b5e50]">
          按鍵盤 <span className="text-[#a89880]">1‑5</span> 快速選擇
        </p>
      </div>
    </div>
  );
}
