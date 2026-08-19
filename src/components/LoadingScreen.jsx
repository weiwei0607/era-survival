import { useState } from 'react';

export default function LoadingScreen({ faction, eventIndex = 0, error, onRetry, onGiveUpAi, mode = 'static' }) {
  const [retrying, setRetrying] = useState(false);

  if (error) {
    const handleRetry = async () => {
      if (retrying) return;
      setRetrying(true);
      try {
        await onRetry();
      } finally {
        setRetrying(false);
      }
    };

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in">
        <div className="text-center max-w-xs">
          <div className="text-5xl mb-5">⚠️</div>
          <p className="font-black mb-2" style={{ color: '#c44444' }}>生成失敗</p>
          <p className="text-xs text-[#a89272] mb-6 leading-relaxed">{error}</p>
          <button onClick={handleRetry} disabled={retrying}
            className="px-8 py-3 rounded-xl font-bold text-sm transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
            style={{ background: 'linear-gradient(135deg, #d4a94e, #b8882a)', color: '#15110d', boxShadow: '0 4px 16px rgba(212,169,78,0.3)' }}>
            {retrying ? '重試中...' : '重試'}
          </button>
          {mode === 'ai' && onGiveUpAi && (
            <button onClick={onGiveUpAi}
              className="block w-full mt-3 text-xs text-[#6b5840] hover:text-[#a89272] transition-colors underline">
              改用預寫劇情繼續遊戲
            </button>
          )}
        </div>
      </div>
    );
  }

  const isFirst = eventIndex === 0;
  const title = isFirst
    ? (mode === 'ai' ? '正在生成劇情' : '正在載入劇情')
    : (mode === 'ai' ? '歷史正在改寫' : '載入下一章');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden>
        <div className="w-64 h-64 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #d4a94e 0%, transparent 70%)', filter: 'blur(40px)' }} />
      </div>

      <div className="text-center relative z-10">
        <div className="text-6xl mb-6 animate-float">{isFirst ? '⚔️' : '📜'}</div>

        <p className="font-black text-lg mb-2 text-gold-glow">{title}</p>

        {isFirst ? (
          <div className="space-y-1">
            <p className="text-xs text-[#6b5840]">
              以 <span className="text-[#a89272] font-bold">{faction?.name}</span> 身份穿越至
            </p>
            <p className="text-xs text-[#6b5840]">1900年 義和團之亂</p>
          </div>
        ) : (
          <p className="text-xs text-[#6b5840]">
            {mode === 'ai' ? '根據你的選擇，生成第' : '準備第'}
            <span className="text-[#a89272] font-bold"> {eventIndex + 1} </span>
            個歷史事件
          </p>
        )}

        {/* Animated dots */}
        <div className="flex gap-2 justify-center mt-8">
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-2 h-2 rounded-full"
              style={{
                background: '#d4a94e',
                animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                boxShadow: '0 0 6px rgba(212,169,78,0.5)',
              }} />
          ))}
        </div>
      </div>
    </div>
  );
}
