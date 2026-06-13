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

  const progress = ((eventIndex + 1) / 5) * 100;

  return (
    <div className="min-h-screen p-5 animate-fade-in">
      <div className="max-w-sm mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold tracking-[3px] text-[#6b5840] uppercase">
            事件 {eventIndex + 1} / 5
          </span>
          <span className="text-[11px] px-2.5 py-1 rounded-full font-bold"
            style={{ background: 'rgba(212,169,78,0.12)', color: '#d4a94e', border: '1px solid rgba(212,169,78,0.25)' }}>
            {faction.name}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 rounded-full mb-6 overflow-hidden" style={{ background: '#1e1812' }}>
          <div className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #d4a94e, #f0c870)',
              boxShadow: '0 0 8px rgba(212,169,78,0.5)',
            }} />
        </div>

        {/* Event text card */}
        <div className="mb-5 p-5 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, #261e17 0%, #1e1812 100%)',
            border: '1px solid #4d3e2e',
            boxShadow: 'inset 0 1px 0 rgba(212,169,78,0.06), 0 4px 16px rgba(0,0,0,0.4)',
          }}>
          <h2 className="text-xl font-black mb-3 leading-tight text-gold-glow">
            {event.title}
          </h2>
          <p className="text-sm leading-[1.9] text-[#a89272]">{event.desc}</p>
        </div>

        {/* Stats */}
        <div className="mb-5">
          <StatsBar stats={stats} animate />
        </div>

        {/* Choices */}
        <div className="space-y-2.5">
          <p className="text-[10px] text-[#6b5840] tracking-[2px] mb-2 text-center">── 選擇你的應對 ──</p>
          {event.choices.map((c, i) => (
            <button
              key={i}
              disabled={isLoading}
              onClick={() => onChoose(c)}
              className="w-full p-4 rounded-xl text-left transition-all group disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]"
              style={{ background: '#1e1812', border: '1px solid #3a2e22', boxShadow: '0 2px 8px rgba(0,0,0,0.3)', transition: 'all 0.15s ease' }}
              onMouseEnter={e => {
                if (!isLoading) {
                  e.currentTarget.style.borderColor = 'rgba(212,169,78,0.5)';
                  e.currentTarget.style.background = '#261e17';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,169,78,0.08)';
                }
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#3a2e22';
                e.currentTarget.style.background = '#1e1812';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
              }}
            >
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold transition-all"
                  style={{ background: '#2a2018', color: '#6b5840', border: '1px solid #3a2e22' }}>
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-[#ecddc6] text-sm mb-1 leading-snug">{c.label}</h4>
                  {c.desc && <p className="text-xs text-[#a89272] mb-2 leading-relaxed">{c.desc}</p>}
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(c.delta).map(([k, v]) => {
                      if (v === 0) return null;
                      const isPos = v > 0;
                      return (
                        <span key={k} className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                          style={{
                            background: isPos ? 'rgba(90,158,90,0.18)' : 'rgba(196,68,68,0.18)',
                            color: isPos ? '#5a9e5a' : '#c44444',
                            border: `1px solid ${isPos ? 'rgba(90,158,90,0.3)' : 'rgba(196,68,68,0.3)'}`,
                          }}>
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

        <p className="mt-5 text-center text-[10px] text-[#6b5840]">
          按 <span className="text-[#a89272]">1‑{event.choices.length}</span> 快速選擇
        </p>
      </div>
    </div>
  );
}
