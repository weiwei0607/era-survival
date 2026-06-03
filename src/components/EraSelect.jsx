import { ERA_NAME, ERA_DESC } from '../eras/1900/config.js';

export default function EraSelect({ onSelect }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black text-[#c9a84c] mb-3 tracking-widest">時代大逃殺</h1>
        <p className="text-[#a89880] text-sm max-w-xs mx-auto leading-relaxed">
          選一個時代，選一個陣營，<br />在歷史洪流中活下去。
        </p>
      </div>

      <div className="w-full max-w-sm space-y-4">
        <button
          onClick={() => onSelect('1900')}
          className="w-full p-5 rounded-2xl bg-[#2d2420] border border-[#c9a84c]/40 text-left hover:border-[#c9a84c] hover:bg-[#362c24] transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg font-bold text-[#e8dcc8] group-hover:text-[#c9a84c] transition-colors">{ERA_NAME}</span>
            <span className="text-xs px-2 py-1 rounded-full bg-[#c9a84c]/20 text-[#c9a84c] font-bold">第一彈</span>
          </div>
          <p className="text-xs text-[#a89880] leading-relaxed">{ERA_DESC}</p>
        </button>

        <div className="p-4 rounded-2xl bg-[#251e18] border border-[#3d3228]/50 opacity-50">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-bold text-[#6b5e50]">1644年 明清交替</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#3d3228] text-[#6b5e50] font-bold">即將推出</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#251e18] border border-[#3d3228]/50 opacity-50">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-bold text-[#6b5e50]">220年 三國</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#3d3228] text-[#6b5e50] font-bold">即將推出</span>
          </div>
        </div>
      </div>

      <p className="mt-10 text-[10px] text-[#6b5e50]">靜態版本 v0.1 · 無需網路即可遊玩</p>
    </div>
  );
}
