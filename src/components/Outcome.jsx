import { useEffect } from 'react';
import StatsBar from './StatsBar.jsx';
import { getDeathText, getEndingText } from '../engine/gameEngine.js';

export default function Outcome({ gameState, onRestart, onBackToEra }) {
  const { stats, result, deadStat, faction, history } = gameState;
  const ending = getEndingText(result);

  const isDefeat = result === 'defeat';
  const isVictory = result === 'victory';

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'r' || e.key === 'R') {
        onRestart();
      } else if (e.key === 'b' || e.key === 'B') {
        onBackToEra();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onRestart, onBackToEra]);

  return (
    <div className="min-h-screen p-6 animate-fade-in">
      <div className="max-w-sm mx-auto">
        {/* Result Banner */}
        <div
          className={`text-center p-6 rounded-2xl mb-6 border ${
            isVictory
              ? 'bg-[#6a6]/10 border-[#6a6]/30'
              : isDefeat
              ? 'bg-[#c44]/10 border-[#c44]/30'
              : 'bg-[#c9a84c]/10 border-[#c9a84c]/30'
          }`}
        >
          <div className={`text-5xl mb-3 ${isVictory ? '' : isDefeat ? 'animate-shake' : ''}`}>
            {isVictory ? '👑' : isDefeat ? '💀' : '🏛️'}
          </div>
          <h2
            className={`text-2xl font-black mb-2 ${
              isVictory ? 'text-[#6a6]' : isDefeat ? 'text-[#c44]' : 'text-[#c9a84c]'
            }`}
          >
            {ending.title}
          </h2>
          <p className="text-sm text-[#a89880] leading-relaxed">{ending.desc}</p>

          {isDefeat && deadStat && (
            <p className="mt-3 text-xs text-[#c44] bg-[#c44]/10 rounded-lg py-2 px-3">
              死因：{getDeathText(deadStat)}
            </p>
          )}
        </div>

        {/* Final Stats */}
        <div className="mb-6">
          <h3 className="text-xs font-bold text-[#6b5e50] uppercase tracking-wider mb-3">最終數值</h3>
          <StatsBar stats={stats} />
        </div>

        {/* History */}
        <div className="mb-6">
          <h3 className="text-xs font-bold text-[#6b5e50] uppercase tracking-wider mb-3">歷程回顧</h3>
          <div className="space-y-2">
            {history.map((h, i) => (
              <div key={i} className="p-3 rounded-xl bg-[#251e18] border border-[#3d3228]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-[#a89880]">事件 {i + 1}</span>
                  <span className="text-xs text-[#c9a84c]">{h.choiceLabel}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {Object.entries(h.delta).map(([k, v]) => {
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
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2.5">
          <button
            onClick={onRestart}
            className="w-full py-3.5 rounded-xl bg-[#c9a84c] text-[#1a1410] font-bold text-sm hover:brightness-110 transition-all active:scale-[0.98]"
          >
            再玩一次（同陣營）
          </button>
          <button
            onClick={onBackToEra}
            className="w-full py-3.5 rounded-xl bg-[#251e18] border border-[#3d3228] text-[#a89880] font-bold text-sm hover:border-[#a89880] transition-all active:scale-[0.98]"
          >
            選擇其他陣營
          </button>
        </div>

        {/* Keyboard hints */}
        <p className="mt-4 text-center text-[10px] text-[#6b5e50]">
          <span className="text-[#a89880]">R</span> 再玩一次 · <span className="text-[#a89880]">B</span> 選擇其他陣營
        </p>
      </div>
    </div>
  );
}
