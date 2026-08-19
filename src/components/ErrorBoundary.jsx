import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('[era-survival] Uncaught error:', error, info);
  }

  handleReset = () => {
    try {
      localStorage.removeItem('era_survival_v1');
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#1a1410]">
          <div className="text-5xl mb-5">⚠️</div>
          <p className="font-black mb-2 text-[#c44444]">遊戲發生錯誤</p>
          <p className="text-xs text-[#a89272] mb-6 leading-relaxed max-w-xs">
            出現未預期的問題，重新開始可以解決大部分狀況。
          </p>
          <button
            onClick={this.handleReset}
            className="px-8 py-3 rounded-xl font-bold text-sm"
            style={{ background: 'linear-gradient(135deg, #d4a94e, #b8882a)', color: '#15110d' }}
          >
            重新開始
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
