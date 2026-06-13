import { STAT_KEYS } from '../engine/gameEngine.js';

const STAT_META = {
  '財富':  { color: '#d4a94e', bg: 'rgba(212,169,78,0.12)',  border: 'rgba(212,169,78,0.25)',  icon: '💰' },
  '影響力': { color: '#9b7ec8', bg: 'rgba(155,126,200,0.12)', border: 'rgba(155,126,200,0.25)', icon: '👑' },
  '人脈':  { color: '#5e9e7e', bg: 'rgba(94,158,126,0.12)',  border: 'rgba(94,158,126,0.25)',  icon: '🤝' },
  '聲望':  { color: '#c07860', bg: 'rgba(192,120,96,0.12)',  border: 'rgba(192,120,96,0.25)',  icon: '📜' },
};

export default function StatsBar({ stats, animate }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {STAT_KEYS.map((key, i) => {
        const val = stats[key];
        const pct = Math.max(0, Math.min(100, val));
        const isLow = val <= 20;
        const isHigh = val > 80;
        const meta = STAT_META[key] || { color: '#a89272', bg: 'rgba(168,146,114,0.12)', border: 'rgba(168,146,114,0.25)', icon: '📊' };
        const barColor = isLow ? '#c44444' : meta.color;
        const barBg = isLow ? 'rgba(196,68,68,0.12)' : meta.bg;
        const barBorder = isLow ? 'rgba(196,68,68,0.3)' : meta.border;

        return (
          <div key={key}
            className={animate ? 'animate-fade-in' : ''}
            style={{
              background: barBg,
              borderRadius: 10,
              padding: '10px 12px',
              border: `1px solid ${barBorder}`,
              animationDelay: animate ? `${i * 0.06}s` : '0s',
            }}>
            <div className="flex justify-between items-center mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px]">{meta.icon}</span>
                <span className="text-xs font-bold" style={{ color: meta.color }}>{key}</span>
              </div>
              <span className={`text-sm font-black ${isLow ? 'animate-pulse-soft' : ''}`}
                style={{
                  color: isLow ? '#c44444' : isHigh ? '#5a9e5a' : '#ecddc6',
                  textShadow: isLow ? '0 0 8px rgba(196,68,68,0.5)' : isHigh ? '0 0 8px rgba(90,158,90,0.5)' : 'none',
                }}>
                {val}
              </span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.3)' }}>
              <div
                className="h-full rounded-full stat-bar-fill"
                style={{
                  width: `${pct}%`,
                  background: isLow
                    ? 'linear-gradient(90deg, #c44444, #e05555)'
                    : `linear-gradient(90deg, ${barColor}aa, ${barColor})`,
                  boxShadow: isLow ? '0 0 6px rgba(196,68,68,0.5)' : `0 0 6px ${barColor}60`,
                  animationDelay: animate ? `${i * 0.06 + 0.2}s` : '0s',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
