import { useState } from 'react';
import { ERA_NAME, ERA_DESC } from '../eras/1900/config.js';
import { getGroqKey, saveGroqKey } from '../utils/groq.js';

export default function EraSelect({ onSelect }) {
  const [showSettings, setShowSettings] = useState(false);
  const [keyInput, setKeyInput] = useState(getGroqKey);

  function handleSaveKey() {
    saveGroqKey(keyInput.trim());
    setShowSettings(false);
  }

  const hasKey = !!getGroqKey();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in">
      {/* Settings button */}
      <button
        onClick={() => setShowSettings(true)}
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg bg-[#251e18] border border-[#3d3228] text-[#6b5e50] hover:text-[#a89880] hover:border-[#a89880] transition-all text-sm"
        title="設定 Groq API Key"
      >
        ⚙
      </button>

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

      <p className="mt-10 text-[10px] text-[#6b5e50]">
        {hasKey ? 'AI 模式 · Groq 驅動' : '靜態版本 v0.1 · 無需網路即可遊玩'}
      </p>

      {/* Settings modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6 z-50">
          <div className="w-full max-w-sm bg-[#2d2420] border border-[#3d3228] rounded-2xl p-6 animate-fade-in">
            <h3 className="font-black text-[#c9a84c] mb-1">Groq API Key</h3>
            <p className="text-xs text-[#6b5e50] mb-4">
              設定後每局將由 AI 動態生成歷史事件，不設定則使用預設劇情。
              <br />
              免費申請：
              <a href="https://console.groq.com" target="_blank" rel="noreferrer" className="text-[#a89880] underline ml-1">console.groq.com</a>
            </p>
            <input
              type="password"
              value={keyInput}
              onChange={e => setKeyInput(e.target.value)}
              placeholder="gsk_..."
              className="w-full px-3 py-2.5 rounded-xl bg-[#1a1410] border border-[#3d3228] text-[#e8dcc8] text-sm font-mono focus:outline-none focus:border-[#c9a84c] mb-4"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#251e18] border border-[#3d3228] text-[#a89880] text-sm font-bold hover:border-[#a89880] transition-all"
              >
                取消
              </button>
              <button
                onClick={handleSaveKey}
                className="flex-1 py-2.5 rounded-xl bg-[#c9a84c] text-[#1a1410] text-sm font-bold hover:brightness-110 transition-all"
              >
                儲存
              </button>
            </div>
            {keyInput && (
              <button
                onClick={() => { setKeyInput(''); saveGroqKey(''); setShowSettings(false); }}
                className="w-full mt-2 py-1.5 text-xs text-[#6b5e50] hover:text-[#c44] transition-colors"
              >
                清除 Key（切回靜態模式）
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
