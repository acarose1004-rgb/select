import React from 'react';
import { PaperSlip } from '../types';
import { PaperCard } from './PaperCard';

interface GridProps {
  slips: PaperSlip[];
  onSelectSlip: (slip: PaperSlip) => void;
}

export const Grid: React.FC<GridProps> = ({ slips, onSelectSlip }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-4 py-4">
      {/* Retro Draw Board Outer Frame ("추억의 뽑기판" - Watermelon Green Theme with Black Stripes) */}
      <div className="relative p-4 sm:p-6 md:p-8 rounded-3xl bg-emerald-700 border-4 sm:border-8 border-emerald-950 shadow-2xl overflow-hidden text-emerald-950 bg-[repeating-linear-gradient(125deg,#022c22_0,#022c22_22px,#059669_22px,#059669_48px)]">
        
        {/* Decorative Top Hanging Hole */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
          <div className="w-5 h-5 rounded-full bg-black/40 border-2 border-emerald-900 flex items-center justify-center shadow-inner">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-100" />
          </div>
        </div>

        {/* Board Title Emblem Stamp */}
        <div className="flex items-center justify-between mb-3 pt-2 pb-2 border-b-2 border-emerald-500/80 text-xs sm:text-sm font-bold text-white">
          <div className="flex items-center gap-1.5">
            <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-black shadow-sm border border-rose-400">
              🍉 수박맛 추억의 뽑기판 🍉
            </span>
            <span className="text-emerald-100 font-extrabold hidden sm:inline drop-shadow-sm">
              스탬플러로 찍힌 종이를 열어보세요!
            </span>
          </div>
          <div className="text-xs font-mono font-black text-amber-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-800">
            [ 6 x 5 = 총 30개 ]
          </div>
        </div>

        {/* TOP PRIZE BANNERS (1st, 2nd, 3rd, 4th, 5th - Watermelon Juicy Red Style) */}
        <div className="mb-5 space-y-2 max-w-3xl mx-auto">
          {/* 1st Prize Banner */}
          <div className="relative flex items-center px-4 py-2 bg-rose-600 border-3 border-rose-900 rounded-full shadow-md text-white font-black text-xs sm:text-sm">
            <span className="shrink-0 px-2.5 py-0.5 bg-yellow-300 text-rose-950 rounded-full font-black text-xs mr-3 border border-rose-800">
              1st
            </span>
            <span className="truncate">1번 선물 (20개): 학용품 & 귀여운 스티커 세트</span>
          </div>

          {/* 2nd & 3rd Prize Banners */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="relative flex items-center px-3.5 py-1.5 bg-rose-500 border-2 border-rose-800 rounded-full shadow-sm text-white font-extrabold text-xs">
              <span className="shrink-0 px-2 py-0.5 bg-yellow-300 text-rose-950 rounded-full font-black text-[11px] mr-2 border border-rose-800">
                2nd
              </span>
              <span className="truncate">2번 선물 (5개): 맛있는 과자 세트</span>
            </div>
            <div className="relative flex items-center px-3.5 py-1.5 bg-rose-500 border-2 border-rose-800 rounded-full shadow-sm text-white font-extrabold text-xs">
              <span className="shrink-0 px-2 py-0.5 bg-yellow-300 text-rose-950 rounded-full font-black text-[11px] mr-2 border border-rose-800">
                3rd
              </span>
              <span className="truncate">3번 선물 (3개): 문화상품권 / 쿠폰</span>
            </div>
          </div>

          {/* 4th & 5th Prize Banners */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="relative flex items-center px-3.5 py-1.5 bg-rose-500 border-2 border-rose-800 rounded-full shadow-sm text-white font-extrabold text-xs">
              <span className="shrink-0 px-2 py-0.5 bg-yellow-300 text-rose-950 rounded-full font-black text-[11px] mr-2 border border-rose-800">
                4th
              </span>
              <span className="truncate">4번 선물 (2개): 대박 럭키박스!</span>
            </div>
            <div className="relative flex items-center px-3.5 py-1.5 bg-emerald-800 border-2 border-emerald-950 rounded-full shadow-sm text-amber-200 font-extrabold text-xs">
              <span className="shrink-0 px-2 py-0.5 bg-yellow-300 text-emerald-950 rounded-full font-black text-[11px] mr-2 border border-emerald-950">
                ♥
              </span>
              <span className="truncate">행운의 수박 마음 선물</span>
            </div>
          </div>
        </div>

        {/* 6 Columns x 5 Rows Grid Area */}
        <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3 md:gap-4 p-3 bg-emerald-950/60 border-2 border-emerald-500/80 rounded-2xl backdrop-blur-xs">
          {slips.map((slip) => (
            <PaperCard key={slip.id} slip={slip} onClick={onSelectSlip} />
          ))}
        </div>

        {/* Bottom Right Starburst Badge - CONTINUOUS CLOCKWISE ROTATION */}
        <div className="hidden md:flex absolute bottom-2 right-2 w-22 h-22 bg-rose-600 rounded-full border-4 border-amber-300 shadow-2xl items-center justify-center text-center p-2 animate-[spin_8s_linear_infinite] z-20">
          <div className="flex flex-col items-center">
            <span className="text-2xl">🍉</span>
            <span className="text-[10px] font-black text-white leading-tight drop-shadow-md">
              추억의<br/>뽑기왕
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

