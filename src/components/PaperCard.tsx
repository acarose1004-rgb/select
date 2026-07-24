import React from 'react';
import { PaperSlip } from '../types';

interface PaperCardProps {
  slip: PaperSlip;
  onClick: (slip: PaperSlip) => void;
}

// Pastel color palette variations for folded papers
const PASTEL_VARIANTS = [
  'bg-pink-100 border-pink-300 text-pink-700 shadow-pink-100',
  'bg-blue-100 border-blue-300 text-blue-700 shadow-blue-100',
  'bg-amber-100 border-amber-300 text-amber-700 shadow-amber-100',
  'bg-purple-100 border-purple-300 text-purple-700 shadow-purple-100',
  'bg-emerald-100 border-emerald-300 text-emerald-700 shadow-emerald-100',
  'bg-rose-100 border-rose-300 text-rose-700 shadow-rose-100',
];

export const PaperCard: React.FC<PaperCardProps> = ({ slip, onClick }) => {
  const colorIndex = (slip.id - 1) % PASTEL_VARIANTS.length;
  const colorClass = PASTEL_VARIANTS[colorIndex];

  if (slip.isPicked) {
    return (
      <div
        className="relative flex flex-col items-center justify-between p-2 sm:p-2.5 h-28 sm:h-32 md:h-36 rounded-lg bg-neutral-900 border-2 border-black text-white shadow-md select-none transition-all duration-300"
        title={`${slip.id}번 종이: ${slip.pickedByStudentNo ? slip.pickedByStudentNo + '번 학생이 이미 뽑았습니다' : '이미 뽑힌 번호'}`}
      >
        {/* Unlatched Stapler Pin Graphic */}
        <div className="w-9 h-1.5 bg-neutral-700 rounded-full my-0.5 border border-neutral-800 flex justify-between px-0.5 items-center">
          <div className="w-1 h-1 bg-neutral-500 rounded-full" />
          <div className="w-1 h-1 bg-neutral-500 rounded-full" />
        </div>

        {/* Paper Fold Crease Line */}
        <div className="w-full border-b border-dashed border-neutral-800 my-0.5" />

        {/* Number Displayed IN SOLID BLACK on contrasting badge */}
        <div className="flex-1 flex flex-col items-center justify-center w-full">
          <div className="w-full py-1 bg-neutral-300 rounded border border-neutral-400 flex items-center justify-center shadow-inner">
            <span className="text-2xl sm:text-3xl font-black text-black tracking-tight font-mono line-through">
              {slip.id}
            </span>
          </div>

          <span className="mt-1.5 text-[10px] sm:text-xs font-black text-amber-400 bg-black/90 px-2 py-0.5 rounded-full border border-neutral-700">
            {slip.pickedByStudentNo ? `${slip.pickedByStudentNo}번 학생` : '선택 완료'}
          </span>
        </div>

        <div className="text-[9px] text-neutral-500 font-bold uppercase tracking-wider">
          선택 완료
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => onClick(slip)}
      className={`group relative flex flex-col items-center justify-between p-2.5 sm:p-3 h-28 sm:h-32 md:h-36 rounded-lg border-2 ${colorClass} shadow-md hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 active:scale-95 cursor-pointer overflow-hidden`}
    >
      {/* Top Fold Flap with Metallic Stapler Pin */}
      <div className="w-full flex flex-col items-center">
        {/* Metallic Stapler Pin Graphic */}
        <div
          className="w-9 h-1.5 bg-slate-400 rounded-full shadow-xs border border-slate-500 flex justify-between px-1 items-center"
          title="문방구 스탬플러 핀"
        >
          <div className="w-0.5 h-0.5 bg-slate-700 rounded-full" />
          <div className="w-0.5 h-0.5 bg-slate-700 rounded-full" />
        </div>
      </div>

      {/* Horizontal Fold Crease Line */}
      <div className="w-full border-b border-dashed border-current opacity-30 my-1" />

      {/* Folded Paper Slip Number */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <span className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-mono drop-shadow-xs group-hover:scale-110 transition-transform">
          {slip.id}
        </span>
      </div>

      {/* Bottom Label hint */}
      <div className="text-[10px] sm:text-xs font-semibold opacity-70 group-hover:opacity-100 flex items-center gap-0.5">
        <span>열어보기</span>
      </div>

      {/* Corner fold effect */}
      <div className="absolute bottom-0 right-0 w-3 h-3 bg-white/40 border-t border-l border-current/20 rounded-tl-sm pointer-events-none" />
    </button>
  );
};
