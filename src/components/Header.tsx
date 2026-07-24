import React from 'react';
import { Volume2, VolumeX, Grid as KeypadIcon, ShieldCheck, Sparkles, Gift, Download } from 'lucide-react';
import { toggleSound, isSoundEnabled, playPopSound } from '../utils/sound';

interface HeaderProps {
  onOpenKeypad: () => void;
  onOpenTeacherReport: () => void;
  pickedCount: number;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenKeypad,
  onOpenTeacherReport,
  pickedCount,
  totalCount,
}) => {
  const [soundOn, setSoundOn] = React.useState(isSoundEnabled());

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) playPopSound();
  };

  return (
    <header className="relative w-full text-center pt-6 pb-4 px-4 overflow-hidden">
      {/* Decorative Pastel Background Circles */}
      <div className="absolute top-2 left-10 w-24 h-24 bg-pink-200/50 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute top-4 right-10 w-28 h-28 bg-purple-200/50 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-64 h-16 bg-yellow-200/40 rounded-full blur-3xl pointer-events-none" />

      {/* Top Utility Bar */}
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 mb-4 px-2">
        {/* Sound Toggle */}
        <button
          onClick={handleSoundToggle}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white text-slate-700 text-xs font-medium shadow-sm border border-slate-200/80 backdrop-blur transition-all active:scale-95"
          title={soundOn ? '음소거하기' : '소리 켜기'}
        >
          {soundOn ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
              <span>효과음 켜짐</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
              <span>음소거됨</span>
            </>
          )}
        </button>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {/* Direct HTML File Download */}
          <a
            href="/draw.html"
            download="draw.html"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playPopSound()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-md transition-all transform active:scale-95"
            title="클릭하여 컴퓨터에 draw.html 파일로 다운로드 (더블클릭 실행 가능)"
          >
            <Download className="w-3.5 h-3.5" />
            <span>draw.html 다운로드</span>
          </a>

          {/* Quick Number Keypad Button */}
          <button
            onClick={() => {
              playPopSound();
              onOpenKeypad();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white text-xs md:text-sm font-bold shadow-md hover:shadow-lg transition-all transform active:scale-95"
          >
            <KeypadIcon className="w-4 h-4" />
            <span>숫자버튼으로 뽑기</span>
          </button>

          {/* Teacher Final Report Button */}
          <button
            onClick={() => {
              playPopSound();
              onOpenTeacherReport();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xs md:text-sm font-bold shadow-md hover:shadow-lg transition-all transform active:scale-95 border border-indigo-300/40"
          >
            <ShieldCheck className="w-4 h-4 text-yellow-300" />
            <span>최종버튼 (교사용 Excel)</span>
          </button>
        </div>
      </div>

      {/* Main Title */}
      <div className="inline-block relative">
        <div className="flex items-center justify-center gap-2 text-amber-600 font-extrabold text-xs md:text-sm mb-1 tracking-wider">
          <Gift className="w-4 h-4 text-amber-500 animate-bounce" />
          <span className="bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300 shadow-2xs">
            🎪 추억의 문방구 종이 뽑기왕
          </span>
          <Gift className="w-4 h-4 text-amber-500 animate-bounce" />
        </div>

        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-800 tracking-tight drop-shadow-sm"
          style={{ fontFamily: "'Malgun Gothic', '맑은 고딕', sans-serif" }}
        >
          두근두근 나의 선물은~
        </h1>
      </div>

      {/* Sparkling Banner: 선착순 선물을 뽑아라 */}
      <div className="mt-3 inline-flex items-center justify-center">
        <div className="relative group px-6 py-2 rounded-full bg-gradient-to-r from-pink-100 via-yellow-100 to-purple-100 border-2 border-pink-300/60 shadow-md">
          {/* Animated Sparkling Stars */}
          <Sparkles className="w-5 h-5 text-amber-500 absolute -top-2 -left-2 animate-spin" style={{ animationDuration: '4s' }} />
          <Sparkles className="w-4 h-4 text-pink-500 absolute -bottom-1 -right-1 animate-ping" style={{ animationDuration: '2.5s' }} />

          <span className="text-base sm:text-lg md:text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 tracking-wider animate-pulse">
            ✨ 선착순 선물을 뽑아라 ✨
          </span>
        </div>
      </div>

      {/* Sub-text and Progress status */}
      <div className="mt-3 flex items-center justify-center gap-3 text-xs md:text-sm text-slate-600 font-medium">
        <span className="bg-white/80 px-3 py-1 rounded-full border border-pink-200 shadow-xs">
          총 <strong className="text-pink-600">{totalCount}개</strong> 의 접힌 종이
        </span>
        <span className="bg-white/80 px-3 py-1 rounded-full border border-indigo-200 shadow-xs">
          뽑은 학생: <strong className="text-indigo-600">{pickedCount}명</strong>
        </span>
        <span className="bg-white/80 px-3 py-1 rounded-full border border-amber-200 shadow-xs">
          남은 선물: <strong className="text-amber-600">{totalCount - pickedCount}개</strong>
        </span>
      </div>
    </header>
  );
};
