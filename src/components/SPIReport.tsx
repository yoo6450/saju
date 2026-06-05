import React from 'react';
import { Lightbulb, Home, BarChart2, LayoutDashboard, Target } from 'lucide-react';
import { Screen } from '../App';
import Header from './Header';

interface Props {
  onNavigate: (screen: Screen, type: 'push' | 'none') => void;
}

export default function SPIReport({ onNavigate }: Props) {
  return (
    <div className="flex-1 flex flex-col relative w-full items-center pb-32 pt-24 bg-surface-container-lowest">
      <Header />
      
      <main className="flex-grow w-full max-w-7xl mx-auto px-5 md:px-10">
        <section className="mb-12">
          <p className="text-label-caps font-label-caps text-secondary-fixed-dim uppercase tracking-widest mb-2">심리 프로필</p>
          <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface">당신의 십성 성격 지수 (SPI)</h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant mt-4 max-w-2xl">
            고대 십성 역학을 현대 심리학 모델로 매핑하여 당신의 내재적 인지 선호도를 전략적으로 분석합니다.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 glass-panel rounded-xl p-6 relative flex flex-col items-center justify-center min-h-[400px]">
            <p className="text-label-caps font-label-caps text-on-surface-variant absolute top-6 left-6">인지적 분포</p>
            <div className="relative w-64 h-64 glow-cyan rounded-full border border-secondary/20 flex items-center justify-center">
              <div className="absolute w-48 h-48 rounded-full border border-white/5"></div>
              <div className="absolute w-32 h-32 rounded-full border border-white/10"></div>
              <div className="absolute w-full h-px bg-white/10 rotate-0"></div>
              <div className="absolute w-full h-px bg-white/10 rotate-45"></div>
              <div className="absolute w-full h-px bg-white/10 rotate-90"></div>
              <div className="absolute w-full h-px bg-white/10 rotate-[135deg]"></div>
              
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <polygon fill="rgba(0, 245, 255, 0.15)" points="50,10 80,40 60,90 20,70 30,30" stroke="#00dce5" strokeWidth="1" />
                <circle cx="50" cy="10" fill="#00dce5" r="2" />
                <circle cx="80" cy="40" fill="#00dce5" r="2" />
                <circle cx="60" cy="90" fill="#00dce5" r="2" />
                <circle cx="20" cy="70" fill="#00dce5" r="2" />
                <circle cx="30" cy="30" fill="#00dce5" r="2" />
              </svg>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="glass-panel rounded-xl p-6 relative">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="text-primary-container w-4 h-4 text-primary-container fill-current" />
                <h3 className="text-label-caps font-label-caps text-primary-container">핵심 전략 인사이트</h3>
              </div>
              <p className="text-body-lg font-body-lg text-on-surface">
                당신의 <span className="text-secondary-fixed font-bold">'식신'</span> 특성은 STEM 분야에서 높은 생산성으로 나타납니다. 
                이는 체계적인 분석과 추상적 데이터로부터 구조화된 결과물을 만들어내는 타고난 성향을 의미합니다.
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6 flex-grow">
              <h3 className="text-label-caps font-label-caps text-on-surface-variant mb-6">십성-MBTI 벡터</h3>
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center text-data-mono font-data-mono">
                  <span className="text-secondary-fixed">식신 (표현력)</span>
                  <div className="w-1/3 h-px bg-gradient-to-r from-secondary-fixed to-outline-variant/30 relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-secondary-fixed"></div>
                  </div>
                  <span className="text-on-surface-variant text-right">S / N<br/><span className="text-[10px]">인식형 (P)</span></span>
                </div>
                <div className="thin-line"></div>
                <div className="flex justify-between items-center text-data-mono font-data-mono">
                  <span className="text-primary-container">정관 (규칙/질서)</span>
                  <div className="w-1/3 h-px bg-gradient-to-r from-primary-container to-outline-variant/30 relative">
                    <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary-container"></div>
                  </div>
                  <span className="text-on-surface-variant text-right">J / P<br/><span className="text-[10px]">판단형 (J)</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 flex justify-around items-center py-2 px-4 bg-surface-container/60 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_0_30px_rgba(0,245,255,0.15)]">
        <div className="flex flex-col items-center justify-center text-on-surface-variant/70 p-2 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={() => onNavigate('initial', 'none')}>
          <Home className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-label-caps">홈</span>
        </div>
        <div className="flex flex-col items-center justify-center bg-primary-container/20 text-primary-fixed-dim rounded-full p-2 scale-90 duration-200 cursor-pointer text-primary-fixed-dim">
          <BarChart2 className="w-6 h-6 mb-1 fill-current" />
          <span className="text-[10px] font-label-caps">analytics</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant/70 p-2 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={() => onNavigate('dashboard', 'none')}>
          <LayoutDashboard className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-label-caps">dashboard</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant/70 p-2 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={() => onNavigate('roadmap', 'none')}>
          <Target className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-label-caps">strategy</span>
        </div>
      </nav>
    </div>
  );
}
