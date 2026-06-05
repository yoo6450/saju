import React from 'react';
import { Home, BarChart2, LayoutDashboard, Target, Users } from 'lucide-react';
import { Screen } from '../App';
import Header from './Header';

interface Props {
  onNavigate: (screen: Screen, type: 'push' | 'none') => void;
}

export default function StrategyRoadmap({ onNavigate }: Props) {
  return (
    <div className="flex-1 flex flex-col relative w-full items-center pb-32 pt-24">
      <Header />
      
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3 flex flex-col gap-6 sticky top-24 h-fit">
          <div className="mb-4">
            <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-primary-fixed">인생 전략 로드맵</h1>
            <p className="text-on-surface-variant mt-2 font-data-mono text-data-mono opacity-80">주기 분석 및 예측 모델링</p>
          </div>

          <div className="glass-panel rounded-xl p-6 glow-cyan relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full border border-secondary-container/20 opacity-50 pointer-events-none"></div>
            <div className="absolute -right-20 -top-20 w-48 h-48 rounded-full border border-secondary-container/10 opacity-30 pointer-events-none"></div>
            
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-label-caps font-label-caps text-secondary-fixed">오늘의 대응 매뉴얼</h2>
              <span className="text-data-mono font-data-mono text-on-surface-variant text-xs">2023.10.24</span>
            </div>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full border border-secondary-container/50 flex items-center justify-center bg-surface-container/50">
                <Users className="text-secondary-container w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="font-title-md text-title-md text-on-surface">조직 내 영향력</p>
              </div>
            </div>
            
            <p className="text-on-surface-variant mb-6 text-sm leading-relaxed border-l-2 border-secondary-container/50 pl-3">
              오늘은 조직 내 영향력이 높을 가능성이 큽니다. 리더십과 구조화된 소통에 집중하세요. 그룹 환경에서 충동적인 결정은 피하십시오.
            </p>
            
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-error-container/20 text-error border border-error/30 text-[10px] font-label-caps uppercase tracking-wider">리스크: 낮음</span>
              <span className="px-2 py-1 rounded bg-secondary-container/10 text-secondary-container border border-secondary-container/30 text-[10px] font-label-caps uppercase tracking-wider">행동: 주도</span>
            </div>
          </div>

          <div className="glass-panel rounded-xl p-6">
            <h2 className="text-label-caps font-label-caps text-primary-fixed mb-4">현재 대운 (10년)</h2>
            <div className="flex justify-between items-end mb-2">
              <span className="font-data-mono text-data-mono text-on-surface-variant">4단계</span>
              <span className="font-title-md text-title-md text-primary">32-41세</span>
            </div>
            <div className="w-full h-1 bg-surface-container-high rounded-full overflow-hidden mb-4">
              <div className="h-full bg-primary-container w-[40%] rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]"></div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="border border-outline-variant/30 rounded p-3 text-center">
                <span className="block text-[10px] font-label-caps text-on-surface-variant mb-1">요소</span>
                <span className="block font-data-mono text-data-mono text-on-surface">경금 (陽金)</span>
              </div>
              <div className="border border-outline-variant/30 rounded p-3 text-center">
                <span class="block text-[10px] font-label-caps text-on-surface-variant mb-1">집중</span>
                <span className="block font-data-mono text-data-mono text-on-surface">경력 확장</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-2/3 glass-panel rounded-xl p-2 md:p-8 relative">
          <h2 className="text-label-caps font-label-caps text-on-surface-variant mb-8 pl-4 md:pl-0 text-center md:text-left">전략적 지평</h2>
          <div className="relative py-10 no-scrollbar overflow-y-auto max-h-[618px]">
            <div className="timeline-path hidden md:block"></div>
            
            <div className="flex flex-col gap-12 relative z-10">
              <div className="flex flex-col md:flex-row items-center w-full group opacity-60 hover:opacity-100 transition-opacity">
                <div className="w-full md:w-[45%] flex justify-start md:justify-end pr-0 md:pr-8 mb-4 md:mb-0 pl-8 md:pl-0">
                  <div className="text-left md:text-right">
                    <span className="text-data-mono font-data-mono text-on-surface-variant block mb-1">2013 - 2022 (22-31세)</span>
                    <h3 className="font-title-md text-title-md text-on-surface">대운 3단계</h3>
                  </div>
                </div>
                <div className="w-[10%] flex justify-center absolute left-0 md:relative md:left-auto ml-2 md:ml-0">
                  <div className="timeline-node"></div>
                </div>
                <div className="w-full md:w-[45%] pl-8 md:pl-8">
                  <div className="border border-outline-variant/30 rounded p-4 bg-surface-container-low/50 relative">
                    <div className="hidden md:block absolute w-8 h-[1px] bg-outline-variant/50 right-full top-1/2 -translate-y-1/2"></div>
                    <span className="inline-block px-2 py-1 rounded bg-surface-variant text-on-surface-variant text-[10px] font-label-caps uppercase tracking-wider mb-2">자기 수양기</span>
                    <p className="text-sm text-on-surface-variant">기술 습득 및 내부 기반 구축에 집중했던 시기입니다. 외부 가시성은 낮았습니다.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center w-full group">
                <div className="w-full md:w-[45%] flex justify-start md:justify-end pr-0 md:pr-8 mb-4 md:mb-0 pl-8 md:pl-0">
                  <div className="text-left md:text-right">
                    <span className="text-data-mono font-data-mono text-secondary-container block mb-1">2023 - 2032 (32-41세)</span>
                    <h3 className="font-title-md text-title-md text-primary-fixed">대운 4단계</h3>
                  </div>
                </div>
                <div className="w-[10%] flex justify-center absolute left-0 md:relative md:left-auto ml-2 md:ml-0">
                  <div className="timeline-node active">
                    <div className="absolute inset-0 rounded-full border border-secondary-container/50 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                  </div>
                </div>
                <div className="w-full md:w-[45%] pl-8 md:pl-8">
                  <div className="border border-secondary-container/30 rounded-lg p-5 bg-surface-container/60 shadow-[0_0_20px_rgba(0,245,255,0.05)] relative">
                    <div className="hidden md:block absolute w-8 h-[1px] bg-secondary-container/50 right-full top-1/2 -translate-y-1/2"></div>
                    <span className="inline-block px-2 py-1 rounded bg-secondary-container/20 text-secondary-container border border-secondary-container/30 text-[10px] font-label-caps uppercase tracking-wider mb-2">공격적 성장기</span>
                    <p className="text-sm text-on-surface mb-3">높은 변동성과 함께 큰 보상 잠재력이 있는 시기입니다. 전략적 포지셔닝이 매우 중요합니다.</p>
                    
                    <div className="mt-4 border-t border-outline-variant/30 pt-4 flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        <span className="text-xs font-data-mono text-on-surface-variant w-12">2023</span>
                        <span className="text-xs text-on-surface">기반 테스트</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-secondary-container shadow-[0_0_5px_rgba(0,245,255,0.5)]"></div>
                        <span className="text-xs font-data-mono text-secondary-fixed font-bold w-12">2024</span>
                        <span className="text-xs text-secondary-fixed">조직적 확장 (현재)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-outline-variant"></div>
                        <span className="text-xs font-data-mono text-on-surface-variant w-12 opacity-50">2025</span>
                        <span className="text-xs text-on-surface-variant opacity-50">내실 다지기</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center w-full group opacity-80 hover:opacity-100 transition-opacity">
                <div className="w-full md:w-[45%] flex justify-start md:justify-end pr-0 md:pr-8 mb-4 md:mb-0 pl-8 md:pl-0">
                  <div className="text-left md:text-right">
                    <span className="text-data-mono font-data-mono text-on-surface-variant block mb-1">2033 - 2042 (42-51세)</span>
                    <h3 className="font-title-md text-title-md text-on-surface">대운 5단계</h3>
                  </div>
                </div>
                <div className="w-[10%] flex justify-center absolute left-0 md:relative md:left-auto ml-2 md:ml-0">
                  <div className="timeline-node"></div>
                </div>
                <div className="w-full md:w-[45%] pl-8 md:pl-8">
                  <div className="border border-outline-variant/30 rounded p-4 bg-surface-container-low/50 relative">
                    <div className="hidden md:block absolute w-8 h-[1px] bg-outline-variant/50 right-full top-1/2 -translate-y-1/2"></div>
                    <span className="inline-block px-2 py-1 rounded bg-error-container/20 text-error border border-error/30 text-[10px] font-label-caps uppercase tracking-wider mb-2">위험 분산 필요</span>
                    <p className="text-sm text-on-surface-variant">핵심 요소의 충돌이 예상됩니다. 공격적인 확장보다는 자산 보호로 초점을 전환하십시오.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <nav className="md:hidden bg-surface-container/60 backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(0,245,255,0.15)] fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 flex justify-around items-center py-2 px-4 rounded-full">
        <a className="flex items-center justify-center text-on-surface-variant/70 p-3 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('initial', 'none');}}>
          <Home className="w-6 h-6" />
        </a>
        <a className="flex items-center justify-center text-on-surface-variant/70 p-3 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('spi', 'none');}}>
          <BarChart2 className="w-6 h-6" />
        </a>
        <a className="flex items-center justify-center text-on-surface-variant/70 p-3 hover:bg-surface-container-highest/40 rounded-full transition-all cursor-pointer" onClick={(e) => {e.preventDefault(); onNavigate('dashboard', 'none');}}>
          <LayoutDashboard className="w-6 h-6" />
        </a>
        <a className="flex items-center justify-center bg-primary-container/20 text-primary-fixed-dim rounded-full p-3 active:scale-90 duration-200 cursor-pointer text-primary-fixed-dim">
          <Target className="w-6 h-6 fill-current" />
        </a>
      </nav>
    </div>
  );
}
