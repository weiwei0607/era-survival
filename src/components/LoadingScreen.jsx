export default function LoadingScreen({ faction, error, onRetry }) {
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in">
        <div className="text-center max-w-xs">
          <div className="text-4xl mb-4">⚠️</div>
          <p className="text-[#c44] font-bold mb-2">生成失敗</p>
          <p className="text-xs text-[#a89880] mb-6 leading-relaxed">{error}</p>
          <button
            onClick={onRetry}
            className="px-6 py-2.5 rounded-xl bg-[#c9a84c] text-[#1a1410] font-bold text-sm hover:brightness-110 transition-all"
          >
            重試
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in">
      <div className="text-center">
        <div className="text-5xl mb-6 animate-pulse-soft">⚔️</div>
        <p className="text-[#c9a84c] font-bold text-lg mb-2">正在生成劇情</p>
        <p className="text-xs text-[#6b5e50] mb-1">
          以 <span className="text-[#a89880]">{faction?.name}</span> 身份穿越至
        </p>
        <p className="text-xs text-[#6b5e50]">1900年 義和團之亂</p>
        <div className="flex gap-1.5 justify-center mt-8">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]"
              style={{ animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
