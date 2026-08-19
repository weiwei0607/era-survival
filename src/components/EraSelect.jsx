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
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">

      {/* Background decorative Chinese character */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" aria-hidden>
        <span className="text-[28rem] font-black text-[#c9a84c] opacity-[0.025] leading-none animate-fade-slow">亂</span>
      </div>

      {/* Settings button */}
      <button
        onClick={() => setShowSettings(true)}
        className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-xl bg-[#261e17] border border-[#3a2e22] text-[#6b5840] hover:text-[#a89272] hover:border-[#4d3e2e] transition-all text-sm z-10"
        title="設定 Groq API Key"
        aria-label="設定 Groq API Key"
      >
        ⚙
      </button>

      {/* Hero */}
      <div className="text-center mb-12 relative z-10">
        {/* Ornament */}
        <div className="flex items-center justify-center gap-3 mb-5 animate-fade-in">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4a94e]/40" />
          <span className="text-[10px] text-[#6b5840] tracking-[4px] uppercase">Era Survival</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4a94e]/40" />
        </div>

        <h1 className="text-5xl font-black tracking-widest mb-4 animate-fade-in delay-100 text-gold-glow">
          時代大逃殺
        </h1>

        <p className="text-[#a89272] text-sm max-w-[220px] mx-auto leading-loose animate-fade-in delay-200">
          選一個時代，選一個陣營<br />在歷史洪流中活下去
        </p>
      </div>

      {/* Era cards */}
      <div className="w-full max-w-sm space-y-3 relative z-10">
        {/* Active era */}
        <button
          onClick={() => onSelect('1900')}
          className="w-full p-5 rounded-2xl text-left transition-all group card-hover animate-fade-in delay-300"
          style={{
            background: 'linear-gradient(135deg, #2e2318 0%, #221a12 100%)',
            border: '1px solid rgba(212,169,78,0.35)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212,169,78,0.08)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,169,78,0.7)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(212,169,78,0.1), inset 0 1px 0 rgba(212,169,78,0.12)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,169,78,0.35)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212,169,78,0.08)'; }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">⚔️</span>
              <span className="text-base font-bold text-[#ecddc6] group-hover:text-[#d4a94e] transition-colors">{ERA_NAME}</span>
            </div>
            <span className="text-[10px] px-2.5 py-1 rounded-full font-bold"
              style={{ background: 'rgba(212,169,78,0.15)', color: '#d4a94e', border: '1px solid rgba(212,169,78,0.3)' }}>
              第一彈
            </span>
          </div>
          <p className="text-xs text-[#a89272] leading-relaxed">{ERA_DESC}</p>
          <div className="mt-3 flex items-center gap-1 text-[#d4a94e] text-xs font-bold group-hover:gap-2 transition-all">
            <span>開始遊戲</span>
            <span>→</span>
          </div>
        </button>

        {/* Coming soon eras */}
        {[
          { year: '1644年', name: '明清交替', icon: '🏯' },
          { year: '220年',  name: '三國亂世',   icon: '🗡️' },
        ].map(({ year, name, icon }) => (
          <div key={name} className="p-4 rounded-xl opacity-40 cursor-not-allowed animate-fade-in delay-500"
            style={{ background: '#1e1812', border: '1px solid #3a2e22' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span>{icon}</span>
                <div>
                  <span className="text-xs text-[#6b5840]">{year} </span>
                  <span className="text-sm font-bold text-[#6b5840]">{name}</span>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full"
                style={{ background: '#2a2018', color: '#6b5840', border: '1px solid #3a2e22' }}>
                即將推出
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-10 text-center relative z-10 animate-fade-in delay-700">
        <p className="text-[10px] text-[#6b5840] tracking-wider">
          {hasKey ? '⚡ AI 模式 · Groq 驅動' : '📜 靜態版本 · 無需網路即可遊玩'}
        </p>
      </div>

      {/* Settings modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl p-6 animate-fade-in"
            style={{ background: '#261e17', border: '1px solid #4d3e2e', boxShadow: '0 24px 64px rgba(0,0,0,0.7)' }}>
            <h3 className="font-black text-[#d4a94e] mb-1 text-lg">Groq API Key</h3>
            <p className="text-xs text-[#6b5840] mb-4 leading-relaxed">
              設定後每局將由 AI 動態生成歷史事件，不設定則使用預設劇情。
              免費申請：
              <a href="https://console.groq.com" target="_blank" rel="noreferrer" className="text-[#a89272] underline ml-1">console.groq.com</a>
            </p>
            <input
              type="password"
              value={keyInput}
              onChange={e => setKeyInput(e.target.value)}
              placeholder="gsk_..."
              className="w-full px-3 py-2.5 rounded-xl text-[#ecddc6] text-sm font-mono mb-4 focus:outline-none"
              style={{ background: '#15110d', border: '1px solid #3a2e22', transition: 'border-color 0.15s' }}
              onFocus={e => e.target.style.borderColor = '#d4a94e'}
              onBlur={e => e.target.style.borderColor = '#3a2e22'}
            />
            <div className="flex gap-2">
              <button onClick={() => setShowSettings(false)}
                className="flex-1 py-2.5 rounded-xl text-[#a89272] text-sm font-bold transition-all"
                style={{ background: '#1e1812', border: '1px solid #3a2e22' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#4d3e2e'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#3a2e22'}
              >取消</button>
              <button onClick={handleSaveKey}
                className="flex-1 py-2.5 rounded-xl text-[#15110d] text-sm font-bold transition-all hover:brightness-110"
                style={{ background: 'linear-gradient(135deg, #d4a94e, #b8882a)' }}
              >儲存</button>
            </div>
            {keyInput && (
              <button onClick={() => { setKeyInput(''); saveGroqKey(''); setShowSettings(false); }}
                className="w-full mt-2 py-1.5 text-xs text-[#6b5840] hover:text-[#c44444] transition-colors">
                清除 Key（切回靜態模式）
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
