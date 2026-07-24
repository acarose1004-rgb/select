import React from 'react';
import { X, Hash, Sparkles } from 'lucide-react';
import { PaperSlip } from '../types';
import { playPopSound } from '../utils/sound';

interface NumberKeypadModalProps {
  isOpen: boolean;
  slips: PaperSlip[];
  onClose: () => void;
  onSelectSlip: (slip: PaperSlip) => void;
}

export const NumberKeypadModal: React.FC<NumberKeypadModalProps> = ({
  isOpen,
  slips,
  onClose,
  onSelectSlip,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-4 border-amber-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-amber-100 via-yellow-100 to-orange-100 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg font-bold text-slate-800 font-serif">
              숫자버튼 선착순 선물 선택
            </h3>
          </div>

          <button
            onClick={() => {
              playPopSound();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/80 hover:bg-white text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors shadow-xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" /> 원하시는 종이 번호를 선택해주세요!
            </span>
            <p className="text-xs text-slate-500">
              이미 선택된 번호는 검정색으로 표시되며 다시 선택할 수 없습니다.
            </p>
          </div>

          {/* 30 Number Buttons Keypad Grid */}
          <div className="grid grid-cols-6 gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200">
            {slips.map((slip) => {
              if (slip.isPicked) {
                return (
                  <button
                    key={slip.id}
                    disabled
                    className="h-12 flex flex-col items-center justify-center rounded-xl bg-neutral-900 border border-neutral-950 text-neutral-400 opacity-80 cursor-not-allowed select-none"
                    title={`${slip.id}번 종이: 이미 뽑혔습니다.`}
                  >
                    <span className="text-base font-black text-black bg-neutral-400 px-1.5 py-0 rounded line-through">
                      {slip.id}
                    </span>
                    <span className="text-[9px] font-bold text-amber-400">선택됨</span>
                  </button>
                );
              }

              return (
                <button
                  key={slip.id}
                  onClick={() => {
                    playPopSound();
                    onClose();
                    onSelectSlip(slip);
                  }}
                  className="h-12 flex flex-col items-center justify-center rounded-xl bg-white hover:bg-amber-100 text-amber-900 border-2 border-amber-300 hover:border-amber-400 font-black text-lg shadow-sm hover:shadow-md transition-all transform active:scale-95 cursor-pointer"
                >
                  <span>{slip.id}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 px-1 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-white border-2 border-amber-300" />
              <span>선택 가능</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-neutral-900 border border-black" />
              <span>선택 완료 (검정색)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
