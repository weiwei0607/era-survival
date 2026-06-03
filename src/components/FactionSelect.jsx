import { FACTIONS } from '../eras/1900/config.js';
import StatsBar from './StatsBar.jsx';

export default function FactionSelect({ onSelect, onBack }) {
  return (
    <div className="min-h-screen p-6 animate-fade-in">
      <div className="max-w-sm mx-auto">
        <button
          onClick={onBack}
          className="text-xs text-[#a89880] hover:text-[#e8dcc8] mb-4 flex items-center gap-1 transition-colors"
        >
          ← 返回選時代
        </button>

        <h2 className="text-2xl font-black text-[#c9a84c] mb-2">選擇你的陣營</h2>
        <p className="text-xs text-[#a89880] mb-6">不同起始數值將影響你的生存策略</p>

        <div className="space-y-3">
          {FACTIONS.map(f => (
            <button
              key={f.id}
              onClick={() => onSelect(f)}
              className="w-full p-4 rounded-2xl bg-[#2d2420] border border-[#3d3228] text-left hover:border-[#c9a84c]/60 hover:bg-[#362c24] transition-all group"
            >
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center text-lg"
                  style={{ backgroundColor: f.color + '20', color: f.color }}
                >
                  {f.name[0]}
                </div>
                <div>
                  <h3 className="font-bold text-[#e8dcc8] group-hover:text-[#c9a84c] transition-colors">{f.name}</h3>
                  <p className="text-[11px] text-[#a89880] mt-0.5">{f.desc}</p>
                </div>
              </div>
              <StatsBar stats={f.stats} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
