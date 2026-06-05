import React from 'react';
import { Home, BarChart2, LayoutDashboard, Target, Landmark, ArrowRight } from 'lucide-react';
import { Screen } from '../App';
import Header from './Header';

interface Props {
  onNavigate: (screen: Screen, type: 'push' | 'none') => void;
}

export default function CareerDashboard({ onNavigate }: Props) {
  return (
    <div className="flex-1 flex flex-col relative w-full items-center pb-32 pt-24 bg-surface-container-lowest">
      <Header />
      
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-5 md:px-10">
        <div className="mb-12 relative text-left">
          <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface mb-2">
            커리어 전략 대시보드
          </h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl">
            전문적 궤적과 구조적 부의 창출을 최적화하기 위해 에너지적 성향을 분석합니다.
          </p>
          <div className="w-full mt-6 opacity-50 bg-gradient-to-r from-transparent via-primary-container to-transparent h-px"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          <div className="md:col-span-5 flex flex-col gap-5 md:gap-6">
            <div className="glass-panel rounded-xl p-6 glow-primary relative flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-8 z-10">
                <h2 className="text-label-caps font-label-caps text-on-surface uppercase tracking-widest">인지적 균형</h2>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center relative z-10">
                <div className="relative w-48 h-24 mb-6">
                  <div className="absolute inset-0 overflow-hidden rounded-t-[100px]">
                    <div className="w-full h-full border-4 border-surface-container border-b-0 rounded-t-full"></div>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-full overflow-hidden origin-bottom z-10 -rotate-[10deg]">
                    <div className="w-full h-[200%] border-[6px] border-secondary-container rounded-full opacity-80" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 50%, 0 50%)' }}></div>
                  </div>
                  <div className="absolute bottom-0 left-1/2 w-1 h-20 bg-primary-container origin-bottom rounded-t-full transition-transform duration-1000 -rotate-[15deg] -translate-x-1/2">
                    <div className="absolute top-0 left-1/2 w-2 h-2 rounded-full bg-primary-fixed -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(212,175,55,0.8)]"></div>
                  </div>
                  <div className="absolute bottom-0 left-1/2 w-8 h-8 rounded-full bg-surface border-2 border-primary-container -translate-x-1/2 translate-y-1/2 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-primary-fixed shadow-[0_0_8px_rgba(255,224,136,0.6)]"></div>
                  </div>
                </div>
                <div className="w-full flex justify-between px-4 text-data-mono font-data-mono mt-4">
                  <div className="text-secondary-fixed-dim flex flex-col items-center">
                    <span>이과적 기질</span>
                    <span className="text-xs text-on-surface-variant opacity-70">72%</span>
                  </div>
                  <div className="text-tertiary-container flex flex-col items-center">
                    <span>문과적 기질</span>
                    <span className="text-xs text-on-surface-variant opacity-70">28%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-6 relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="flex items-center gap-3 mb-4">
                <Landmark className="text-primary-container w-5 h-5 fill-current" />
                <h2 className="text-label-caps font-label-caps text-on-surface uppercase tracking-widest">자산 전략</h2>
              </div>
              <div className="mt-4 mb-5">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-body-lg font-body-lg text-on-surface-variant">재무 리스크 수준</span>
                  <span className="text-title-md font-title-md text-secondary-container">낮음-중간</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container flex gap-1 rounded-full overflow-hidden">
                  <div className="h-full bg-secondary-fixed-dim/40 flex-1"></div>
                  <div className="h-full bg-secondary-fixed-dim flex-1"></div>
                  <div className="h-full bg-surface-variant flex-1"></div>
                  <div className="h-full bg-surface-variant flex-1"></div>
                  <div className="h-full bg-surface-variant flex-1"></div>
                </div>
              </div>
              <div className="bg-surface-container/40 p-4 rounded-lg border-l-2 border-primary-container">
                <p className="text-data-mono font-data-mono text-on-surface-variant leading-relaxed">
                  <span className="text-primary-fixed-dim font-semibold block mb-1">관찰 의견:</span>
                  이번 분기에는 보수적인 자산 관리를 권장합니다. 투기적 사업보다는 구조적 축적에 집중하십시오.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col">
            <div className="glass-panel rounded-xl p-6 glow-secondary h-full relative overflow-hidden text-left">
              <div className="absolute -right-20 -bottom-20 w-64 h-64 border border-outline-variant/20 rounded-full opacity-30"></div>
              <div className="absolute -right-10 -bottom-10 w-48 h-48 border border-outline-variant/30 rounded-full opacity-20"></div>
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <h2 className="text-label-caps font-label-caps text-on-surface uppercase tracking-widest mb-1">구조적 적합성</h2>
                  <p className="text-data-mono font-data-mono text-on-surface-variant text-xs">최적합 산업군</p>
                </div>
              </div>
              
              <div className="flex flex-col gap-8 relative z-10 mt-6">
                <div className="group">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center border border-outline-variant/50 group-hover:border-primary-container transition-colors">
                        <Target className="w-4 h-4 text-primary-fixed-dim" />
                      </div>
                      <span className="text-title-md font-title-md text-on-surface">기술 아키텍처</span>
                    </div>
                    <span className="text-data-mono font-data-mono text-primary-fixed">94%</span>
                  </div>
                  <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-container to-primary-fixed rounded-full w-[94%]">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full blur-[4px] opacity-70"></div>
                    </div>
                  </div>
                  <p className="text-data-mono font-data-mono text-on-surface-variant/70 text-xs mt-2 pl-11">강력한 구조 분석 및 금(金) 요소의 정밀함과 일치합니다.</p>
                </div>

                <div className="group">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center border border-outline-variant/50 group-hover:border-secondary-container transition-colors">
                        <Target className="w-4 h-4 text-secondary-fixed-dim" />
                      </div>
                      <span className="text-title-md font-title-md text-on-surface">전략 기획</span>
                    </div>
                    <span className="text-data-mono font-data-mono text-secondary-fixed">88%</span>
                  </div>
                  <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-secondary-fixed-dim to-secondary-fixed rounded-full w-[88%]">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-secondary rounded-full blur-[4px] opacity-70"></div>
                    </div>
                  </div>
                  <p className="text-data-mono font-data-mono text-on-surface-variant/70 text-xs mt-2 pl-11">거시적 비전과 수(水) 요소의 적응력을 활용합니다.</p>
                </div>

                <div className="group">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center border border-outline-variant/50 group-hover:border-tertiary-container transition-colors">
                        <Target className="w-4 h-4 text-tertiary-fixed-dim" />
                      </div>
                      <span className="text-title-md font-title-md text-on-surface">콘텐츠 제작</span>
                    </div>
                    <span className="text-data-mono font-data-mono text-tertiary-fixed">65%</span>
                  </div>
                  <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-on-tertiary-container to-tertiary-container rounded-full w-[65%]">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-tertiary rounded-full blur-[4px] opacity-70"></div>
                    </div>
                  </div>
                  <p className="text-data-mono font-data-mono text-on-surface-variant/70 text-xs mt-2 pl-11">목(木) 요소의 표현력이 필요하며, 현재 구조적 논리 다음으로 보조적인 위치에 있습니다.</p>
                </div>
              </div>

              <div className="mt-10 flex justify-end">
                <button 
                  onClick={() => onNavigate('roadmap', 'push')}
                  className="bg-transparent border border-secondary-fixed-dim/50 text-secondary-fixed-dim px-6 py-2 rounded-full text-label-caps font-label-caps uppercase tracking-wider hover:bg-secondary-fixed-dim/10 transition-colors flex items-center gap-2"
                >
                  <span>심층 분석하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 flex justify-around items-center py-2 px-4 bg-surface-container/60 backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(0,245,255,0.15)] rounded-full">
        <a className="flex items-center justify-center text-on-surface-variant/70 p-3 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('initial', 'none');}}>
          <Home className="w-6 h-6" />
        </a>
        <a className="flex items-center justify-center text-on-surface-variant/70 p-3 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('spi', 'none');}}>
          <BarChart2 className="w-6 h-6" />
        </a>
        <a className="flex items-center justify-center bg-primary-container/20 text-primary-fixed-dim rounded-full p-3 active:scale-90 duration-200 cursor-pointer text-primary-fixed-dim" onClick={(e) => {e.preventDefault(); onNavigate('dashboard', 'none');}}>
          <LayoutDashboard className="w-6 h-6 fill-current" />
        </a>
        <a className="flex items-center justify-center text-on-surface-variant/70 p-3 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('roadmap', 'none');}}>
          <Target className="w-6 h-6" />
        </a>
      </nav>

      <nav className="hidden md:flex fixed top-1/2 -translate-y-1/2 left-4 flex-col gap-6 p-4 glass-panel rounded-full shadow-[0_0_30px_rgba(0,245,255,0.05)] z-40">
        <a className="text-on-surface-variant/70 hover:text-primary-fixed transition-colors cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('initial', 'none');}}>
          <Home className="w-6 h-6" />
        </a>
        <a className="text-on-surface-variant/70 hover:text-primary-fixed transition-colors cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('spi', 'none');}}>
          <BarChart2 className="w-6 h-6" />
        </a>
        <a className="text-primary-fixed-dim bg-primary-container/10 p-2 rounded-full -m-2 flex items-center justify-center cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('dashboard', 'none');}}>
          <LayoutDashboard className="w-6 h-6 fill-current" />
        </a>
        <a className="text-on-surface-variant/70 hover:text-primary-fixed transition-colors cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('roadmap', 'none');}}>
          <Target className="w-6 h-6" />
        </a>
      </nav>
    </div>
  );
}
