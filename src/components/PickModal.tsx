import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { X, Sparkles, User, CheckCircle2, AlertCircle, Scissors } from 'lucide-react';
import { PaperSlip } from '../types';
import { playStaplerClick, playSuspenseTick, playFanfareSound, playPopSound } from '../utils/sound';
import { PRIZE_META } from '../utils/game';

interface PickModalProps {
  slip: PaperSlip | null;
  prizes: Record<number, string>;
  existingStudentPickMap: Record<number, number>; // studentNo -> paperId
  onClose: () => void;
  onConfirmPick: (paperId: number, studentNo: number, giftCode: number) => void;
}

export const PickModal: React.FC<PickModalProps> = ({
  slip,
  prizes,
  existingStudentPickMap,
  onClose,
  onConfirmPick,
}) => {
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const [customStudentInput, setCustomStudentInput] = useState<string>('');
  const [studentError, setStudentError] = useState<string>('');

  // Stages: 'STUDENT_INPUT' -> 'SUSPENSE_2S' -> 'REVEALED'
  const [stage, setStage] = useState<'STUDENT_INPUT' | 'SUSPENSE_2S' | 'REVEALED'>('STUDENT_INPUT');
  const [countdown, setCountdown] = useState<number>(2.0);

  useEffect(() => {
    if (!slip) {
      setStage('STUDENT_INPUT');
      setSelectedStudent(null);
      setCustomStudentInput('');
      setStudentError('');
      setCountdown(2.0);
    }
  }, [slip]);

  // Handle 2-second suspense timer
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    let interval: NodeJS.Timeout | null = null;

    if (stage === 'SUSPENSE_2S' && slip) {
      playStaplerClick();

      const startTime = Date.now();
      const durationMs = 2000;

      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, (durationMs - elapsed) / 1000);
        setCountdown(remaining);
        playSuspenseTick(1.0 + (2.0 - remaining) * 0.3);
      }, 200);

      timer = setTimeout(() => {
        if (interval) clearInterval(interval);
        setStage('REVEALED');
        setCountdown(0);

        // Play fanfare sound
        playFanfareSound(slip.giftCode);

        // If high prize (Code 3 or 4), fire celebratory confetti
        if (slip.giftCode >= 3) {
          confetti({
            particleCount: slip.giftCode === 4 ? 120 : 60,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#f43f5e', '#ec4899', '#a855f7', '#3b82f6', '#eab308'],
          });
        }
      }, 2000);
    }

    return () => {
      if (timer) clearTimeout(timer);
      if (interval) clearInterval(interval);
    };
  }, [stage, slip]);

  if (!slip) return null;

  const handleSelectStudent = (sNo: number) => {
    playPopSound();
    // Check if student already picked
    if (existingStudentPickMap[sNo]) {
      setStudentError(`${sNo}번 학생은 이미 ${existingStudentPickMap[sNo]}번 종이를 뽑았습니다!`);
      setSelectedStudent(null);
      return;
    }
    setStudentError('');
    setSelectedStudent(sNo);
    setCustomStudentInput(String(sNo));
  };

  const handleCustomInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(customStudentInput, 10);
    if (isNaN(num) || num < 1 || num > 30) {
      setStudentError('학생 번호는 1번부터 30번까지 입력해주세요!');
      return;
    }
    if (existingStudentPickMap[num]) {
      setStudentError(`${num}번 학생은 이미 ${existingStudentPickMap[num]}번 종이를 뽑았습니다!`);
      return;
    }
    setStudentError('');
    setSelectedStudent(num);
  };

  const handleStartReveal = () => {
    if (!selectedStudent) {
      setStudentError('선물을 뽑을 학생 번호를 먼저 선택해주세요!');
      return;
    }
    setStage('SUSPENSE_2S');
  };

  const handleFinalConfirm = () => {
    if (slip && selectedStudent) {
      playPopSound();
      onConfirmPick(slip.id, selectedStudent, slip.giftCode);
      onClose();
    }
  };

  const prizeMeta = PRIZE_META[slip.giftCode] || PRIZE_META[1];
  const prizeName = prizes[slip.giftCode] || '선물';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border-4 border-pink-200 overflow-hidden">
        {/* Top Header Banner */}
        <div className="px-6 py-4 bg-gradient-to-r from-pink-100 via-purple-100 to-indigo-100 border-b border-pink-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-pink-500 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              {slip.id}
            </span>
            <h3 className="text-lg font-bold text-slate-800 font-serif">
              {slip.id}번 종이 열어보기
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
        <div className="p-6">
          {/* STAGE 1: Student Number Selection */}
          {stage === 'STUDENT_INPUT' && (
            <div className="space-y-5">
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold mb-2">
                  <User className="w-3.5 h-3.5" /> 필수 확인
                </span>
                <h4 className="text-xl font-bold text-slate-800">
                  누가 {slip.id}번 종이를 뽑나요?
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  선착순으로 진행되며, 한 학생당 1개의 종이만 뽑을 수 있어요.
                </p>
              </div>

              {studentError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2 animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span>{studentError}</span>
                </div>
              )}

              {/* Student Number Input Form */}
              <form onSubmit={handleCustomInputSubmit} className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={customStudentInput}
                  onChange={(e) => {
                    setCustomStudentInput(e.target.value);
                    const val = parseInt(e.target.value, 10);
                    if (!isNaN(val) && val >= 1 && val <= 30) {
                      if (!existingStudentPickMap[val]) {
                        setSelectedStudent(val);
                        setStudentError('');
                      }
                    } else {
                      setSelectedStudent(null);
                    }
                  }}
                  placeholder="학생 번호 입력 (1~30)"
                  className="flex-1 px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 text-slate-800 text-sm font-bold outline-none transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  확인
                </button>
              </form>

              {/* Quick Select Buttons 1~30 */}
              <div>
                <div className="text-xs font-bold text-slate-500 mb-2 flex items-center justify-between">
                  <span>빠른 학생 번호 선택:</span>
                  {selectedStudent && (
                    <span className="text-pink-600 font-extrabold bg-pink-50 px-2 py-0.5 rounded-md border border-pink-200">
                      {selectedStudent}번 학생 선택됨
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-6 gap-1.5 max-h-48 overflow-y-auto p-1 bg-slate-50 rounded-2xl border border-slate-200/80">
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((sNo) => {
                    const isAlreadyPicked = !!existingStudentPickMap[sNo];
                    const isSelected = selectedStudent === sNo;

                    return (
                      <button
                        key={sNo}
                        type="button"
                        disabled={isAlreadyPicked}
                        onClick={() => handleSelectStudent(sNo)}
                        className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                          isAlreadyPicked
                            ? 'bg-slate-200 text-slate-400 border-slate-300 line-through cursor-not-allowed opacity-60'
                            : isSelected
                            ? 'bg-pink-500 text-white border-pink-600 shadow-md ring-2 ring-pink-300 scale-105'
                            : 'bg-white hover:bg-pink-50 text-slate-700 border-slate-200 hover:border-pink-300'
                        }`}
                      >
                        {sNo}번
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Button to Start 2s Reveal */}
              <button
                type="button"
                onClick={handleStartReveal}
                disabled={!selectedStudent}
                className={`w-full py-3.5 rounded-2xl text-base font-black shadow-lg transition-all transform active:scale-98 flex items-center justify-center gap-2 ${
                  selectedStudent
                    ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white hover:opacity-95 shadow-pink-200'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                }`}
              >
                <Scissors className="w-5 h-5 animate-bounce" />
                <span>선물 종이 열기 (2초의 기다림!)</span>
              </button>
            </div>
          )}

          {/* STAGE 2: 2-Seconds Suspense Animation */}
          {stage === 'SUSPENSE_2S' && (
            <div className="py-8 flex flex-col items-center justify-center text-center space-y-6">
              {/* Folded Paper Unfolding Visual Animation */}
              <div className="relative w-44 h-48 bg-amber-100 rounded-2xl border-4 border-amber-300 shadow-xl flex flex-col items-center justify-center overflow-hidden animate-pulse">
                {/* Stapler Pin Removing Graphic */}
                <div className="absolute top-3 w-16 h-2.5 bg-slate-400 rounded-full border border-slate-600 animate-bounce flex items-center justify-between px-1">
                  <span className="text-[8px] text-amber-300">✂️</span>
                  <span className="text-[8px] text-amber-300">✂️</span>
                </div>

                <div className="w-full border-b-2 border-dashed border-amber-300 my-2" />

                <div className="flex flex-col items-center gap-1">
                  <Scissors className="w-8 h-8 text-pink-500 animate-spin" style={{ animationDuration: '1s' }} />
                  <span className="text-xs font-bold text-amber-800">
                    스탬플러 알을 뜯는 중...
                  </span>
                </div>

                <div className="mt-3 text-3xl font-black text-pink-600 font-mono">
                  {countdown.toFixed(1)}초
                </div>
              </div>

              {/* Suspense Progress Bar */}
              <div className="w-full max-w-xs space-y-1">
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className="bg-gradient-to-r from-pink-500 to-purple-600 h-full transition-all duration-100"
                    style={{ width: `${((2.0 - countdown) / 2.0) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 font-medium animate-pulse">
                  두근두근! 무슨 선물이 나올까? 👀
                </p>
              </div>
            </div>
          )}

          {/* STAGE 3: Gift Revealed */}
          {stage === 'REVEALED' && (
            <div className="py-4 text-center space-y-5 animate-scaleUp">
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-extrabold">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{selectedStudent}번 학생 축하합니다!</span>
              </div>

              {/* Prize Box */}
              <div className={`p-6 rounded-3xl border-3 bg-gradient-to-b ${prizeMeta.bgGradient} space-y-3`}>
                <div className="text-6xl animate-bounce">{prizeMeta.icon}</div>

                {/* Big Number Display Requirement: "선물은 20개는 숫자'1'을 , 5개는 숫자'2'를, 3개는 숫자'3'을 , 2개는 숫자 '4' 를 숫자로 확인하게 해줘" */}
                <div className="inline-block px-5 py-2 rounded-2xl bg-white shadow-md border border-slate-200">
                  <span className="text-xs font-bold text-slate-400 block">당첨 선물 번호</span>
                  <span className={`text-4xl sm:text-5xl font-black ${prizeMeta.color} font-mono`}>
                    {slip.giftCode}번 선물
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-800">
                  {prizeName}
                </h3>
              </div>

              <p className="text-xs text-slate-500 font-medium">
                선택된 {slip.id}번 종이는 이제 목록에서 검정색으로 표시됩니다!
              </p>

              {/* Final Confirm Button */}
              <button
                onClick={handleFinalConfirm}
                className="w-full py-3.5 bg-slate-900 hover:bg-black text-white text-base font-bold rounded-2xl shadow-xl transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>뽑기 완료 & 목록으로 돌아가기</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
