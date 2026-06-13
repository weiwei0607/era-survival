import { useEffect } from 'react';
import StatsBar from './StatsBar.jsx';
import { getDeathText, getEndingText } from '../engine/gameEngine.js';

export default function Outcome({ gameState, onRestart, onBackToEra }) {
  const { stats, result, deadStat, faction, history } = gameState;
  const ending = getEndingText(result);

  const isDefeat = result === 'defeat';
  const isVictory = result === 'victory';

  const accentColor = isVictory ? '#5a9e5a' : isDefeat ? '#c44444' : '#d4a94e';
  const accentDim = isVictory ? 'rgba(90,158,90,0.12)' : isDefeat ? 'rgba(196,68,68,0.12)' : 'rgba(212,169,78,0.12)';
  const accentBorder = isVictory ? 'rgba(90,158,90,0.3)' : isDefeat ? 'rgba(196,68,68,0.3)' : 'rgba(212,169,78,0.3)';

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'r' || e.key === 'R') onRestart();
      else if (e.key === 'b' || e.key === 'B') onBackToEra();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onRestart, onBackToEra]);

  return (
    <div className="min-h-screen p-5 animate-fade-in">
      <div className="max-w-sm mx-auto">

        {/* Result banner */}
        <div className="text-center p-6 rounded-2xl mb-6 relative overflow-hidden"
          style={{ background: accentDim, border: `1px solid ${accentBorder}`, boxShadow: `0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 ${accentBorder}` }}>
          {/* Subtle top line */}
          <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
            style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }} />

          <div className={`text-5xl mb-4 ${isDefeat ? 'animate-shake' : 'animate-float'}`}>
            {isVictory ? '👑' : isDefeat ? '💀' : '🏛️'}
          </div>
          <h2 className="text-2xl font-black mb-2" style={{ color: accentColor, textShadow: `0 0 16px ${accentColor}60` }}>
            {ending.title}
          </h2>
          <p className="text-sm text-[#a89272] leading-relaxed">{ending.desc}</p>

          {isDefeat && deadStat && (
            <p className="mt-4 text-xs py-2 px-3 rounded-lg"
              style={{ background: 'rgba(196,68,68,0.12)', color: '#c44444', border: '1px solid rgba(196,68,68,0.25)' }}>
              死因：{getDeathText(deadStat)}
            </p>
          )}
        </div>

        {/* Final stats */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, transparent, #3a2e22)' }} />
            <span className="text-[10px] font-bold text-[#6b5840] tracking-widest uppercase">最終數值</span>
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, transparent, #3a2e22)' }} />
          </div>
          <StatsBar stats={stats} />
        </div>

        {/* History timeline */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, transparent, #3a2e22)' }} />
            <span className="text-[10px] font-bold text-[#6b5840] tracking-widest uppercase">歷程回顧</span>
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, transparent, #3a2e22)' }} />
          </div>
          <div className="space-y-2">
            {history.map((h, i) => (
              <div key={i} className="p-3 rounded-xl animate-fade-in"
                style={{ background: '#1e1812', border: '1px solid #3a2e22', animationDelay: `${i * 0.08}s` }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold tracking-wider text-[#6b5840] uppercase">事件 {i + 1}</span>
                  <span className="text-xs font-bold" style={{ color: '#d4a94e' }}>「{h.choiceLabel}」</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(h.delta).map(([k, v]) => {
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
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2.5">
          <button onClick={onRestart}
            className="w-full py-3.5 rounded-xl font-bold text-sm transition-all active:scale-[0.98] hover:brightness-110"
            style={{ background: 'linear-gradient(135deg, #d4a94e, #b8882a)', color: '#15110d', boxShadow: '0 4px 16px rgba(212,169,78,0.25)' }}>
            再玩一次（同陣營）
          </button>
          <button onClick={onBackToEra}
            className="w-full py-3.5 rounded-xl font-bold text-sm transition-all active:scale-[0.98]"
            style={{ background: '#1e1812', color: '#a89272', border: '1px solid #3a2e22' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#4d3e2e'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#3a2e22'}>
            選擇其他陣營
          </button>
        </div>

        <p className="mt-4 text-center text-[10px] text-[#6b5840]">
          <span className="text-[#a89272]">R</span> 再玩一次 · <span className="text-[#a89272]">B</span> 選擇其他陣營
        </p>
      </div>
    </div>
  );
}
