import React from 'react';
import { RefreshCw, Map as MapIcon, ArrowRight } from 'lucide-react';
import { Screen } from '../App';
import Header from './Header';

interface Props {
  onNavigate: (screen: Screen, type: 'push' | 'none') => void;
}

export default function InitialScreen({ onNavigate }: Props) {
  return (
    <div className="flex-1 flex flex-col relative w-full items-center">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-[#10131a] to-background"></div>
      
      <Header />
      
      <main className="flex-grow w-full relative z-10 px-5 md:px-10 py-24 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center mb-8">
          <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-secondary mb-2">당신의 천문 좌표를 찾으세요</h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant max-w-lg">
            정확한 시간 앵커를 입력하여 우주 데이터 배열에서 당신의 정밀한 위치를 계산하세요.
          </p>
        </div>

        <div className="glass-panel w-full max-w-2xl rounded-xl p-6 md:p-8 relative glow-effect overflow-hidden">
          <div className="absolute top-0 left-10 w-px h-full bg-outline-variant/20"></div>
          <div className="absolute top-10 left-0 w-full h-px bg-outline-variant/20"></div>
          
          <form className="relative z-10 space-y-8">
            <div className="grid grid-cols-3 gap-4 md:gap-6">
              <div className="flex flex-col relative group">
                <label className="text-label-caps font-label-caps text-secondary-fixed-dim border-none mb-1 text-left">년</label>
                <input className="input-glass w-full py-2 text-data-mono font-data-mono text-lg bg-transparent px-0 placeholder:text-on-surface-variant/30" placeholder="YYYY" type="number"/>
              </div>
              <div className="flex flex-col relative group">
                <label className="text-label-caps font-label-caps text-secondary-fixed-dim border-none mb-1 text-left">월</label>
                <input className="input-glass w-full py-2 text-data-mono font-data-mono text-lg bg-transparent px-0 placeholder:text-on-surface-variant/30" placeholder="MM" type="number"/>
              </div>
              <div className="flex flex-col relative group">
                <label className="text-label-caps font-label-caps text-secondary-fixed-dim border-none mb-1 text-left">일</label>
                <input className="input-glass w-full py-2 text-data-mono font-data-mono text-lg bg-transparent px-0 placeholder:text-on-surface-variant/30" placeholder="DD" type="number"/>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 mt-4 items-end">
              <div className="flex flex-col relative group flex-grow w-full">
                <label className="text-label-caps font-label-caps text-secondary-fixed-dim border-none mb-1 text-left">시간 (HH:MM:SS)</label>
                <input className="input-glass w-full py-2 text-data-mono font-data-mono text-lg bg-transparent px-0" type="time" step="1" />
              </div>
              
              <div className="flex items-center gap-2 bg-surface-container-high/50 border border-outline-variant/30 rounded-full px-3 py-1.5 shrink-0">
                <RefreshCw className="text-secondary-fixed-dim w-4 h-4" />
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-label-caps uppercase tracking-wider text-on-surface-variant/70 leading-none mb-0.5">균시차 보정</span>
                  <span className="text-data-mono font-data-mono text-secondary-fixed-dim text-xs leading-none">+16m 03s</span>
                </div>
              </div>
            </div>

            <div className="mt-8 border border-outline-variant/30 rounded-lg overflow-hidden bg-surface-container-low/30 flex flex-col md:flex-row">
              <div className="w-full md:w-1/3 h-32 md:h-auto relative bg-surface-container-lowest flex items-center justify-center">
                 <MapIcon className="w-12 h-12 text-secondary-fixed-dim/40" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 relative">
                      <div className="absolute top-1/2 left-0 w-full h-px bg-secondary-fixed-dim/80"></div>
                      <div className="absolute top-0 left-1/2 w-px h-full bg-secondary-fixed-dim/80"></div>
                    </div>
                 </div>
              </div>
              <div className="p-4 flex flex-col justify-center flex-grow text-left">
                <h3 className="text-label-caps font-label-caps text-on-surface mb-2">공간 앵커 (경도 보정)</h3>
                <div className="flex items-center gap-4 mb-2">
                  <div>
                    <p className="text-[10px] font-label-caps text-on-surface-variant/70">경도</p>
                    <p className="text-data-mono font-data-mono text-sm text-secondary-fixed-dim">135°E / 127.5°E</p>
                  </div>
                  <div className="w-px h-8 bg-outline-variant/30"></div>
                  <div>
                    <p className="text-[10px] font-label-caps text-on-surface-variant/70">위도</p>
                    <p className="text-data-mono font-data-mono text-sm text-secondary-fixed-dim">37.5665° N</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                type="button"
                onClick={() => onNavigate('spi', 'push')}
                className="bg-gradient-to-r from-primary-container to-[#1A1F2C] text-white px-8 py-3 rounded-lg text-label-caps font-label-caps tracking-widest hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all flex items-center gap-2 group border border-primary/20"
              >
                나의 데이터 분석하기
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
