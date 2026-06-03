import { STAT_KEYS } from '../engine/gameEngine.js';

const STAT_COLORS = {
  '財富': '#c9a84c',
  '影響力': '#8b7aa8',
  '人脈': '#7a9e8a',
  '聲望': '#b07060',
};

export default function StatsBar({ stats, animate }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {STAT_KEYS.map(key => {
        const val = stats[key];
        const pct = Math.max(0, Math.min(100, val));
        const isLow = val <= 20;
        const isHigh = val > 80;
        return (
          <div key={key} className={`bg-[#251e18] rounded-lg p-2.5 border border-[#3d3228] ${animate ? 'animate-fade-in' : ''}`}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-[#a89880] font-bold">{key}</span>
              <span className={`text-sm font-black ${isLow ? 'text-[#c44] animate-pulse-soft' : isHigh ? 'text-[#6a6]' : 'text-[#e8dcc8]'}`}>
                {val}
              </span>
            </div>
            <div className="h-2 bg-[#1a1410] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${pct}%`,
                  backgroundColor: isLow ? '#c44' : STAT_COLORS[key],
                  opacity: isLow ? 0.8 : 1,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
