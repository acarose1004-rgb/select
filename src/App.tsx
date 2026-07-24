import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Grid } from './components/Grid';
import { PickModal } from './components/PickModal';
import { NumberKeypadModal } from './components/NumberKeypadModal';
import { TeacherReportModal } from './components/TeacherReportModal';
import { GameState, PaperSlip, StudentResult } from './types';
import { loadGameState, saveGameState, createNewGame } from './utils/game';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => loadGameState());

  // Active Selected Paper for Pick Flow
  const [selectedSlip, setSelectedSlip] = useState<PaperSlip | null>(null);

  // Modals visibility
  const [isKeypadOpen, setIsKeypadOpen] = useState(false);
  const [isTeacherReportOpen, setIsTeacherReportOpen] = useState(false);

  // Save to local storage on any state change
  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  // Derived pick count
  const pickedCount = gameState.slips.filter((s) => s.isPicked).length;

  // Existing student pick mapping (studentNo -> paperId)
  const existingStudentPickMap: Record<number, number> = {};
  (Object.values(gameState.results) as StudentResult[]).forEach((res) => {
    if (res && res.paperId) {
      existingStudentPickMap[res.studentNo] = res.paperId;
    }
  });

  // Handle clicking a paper card
  const handleSelectSlip = (slip: PaperSlip) => {
    if (slip.isPicked) return; // Ignore if already picked
    setSelectedSlip(slip);
  };

  // Handle confirming a pick (after student number input + 2s suspense reveal)
  const handleConfirmPick = (paperId: number, studentNo: number, giftCode: number) => {
    const giftName = gameState.prizes[giftCode] || `${giftCode}번 선물`;
    const timestamp = new Date().toLocaleString('ko-KR');

    setGameState((prev) => {
      // Mark slip as picked
      const newSlips = prev.slips.map((s) =>
        s.id === paperId
          ? {
              ...s,
              isPicked: true,
              pickedByStudentNo: studentNo,
              pickedAt: timestamp,
            }
          : s
      );

      // Record student result
      const newResults = {
        ...prev.results,
        [studentNo]: {
          studentNo,
          paperId,
          giftCode,
          giftName,
          pickedAt: timestamp,
        },
      };

      return {
        ...prev,
        slips: newSlips,
        results: newResults,
      };
    });
  };

  // Handle manual teacher assignment
  const handleManualAssign = (studentNo: number, paperId: number) => {
    const slip = gameState.slips.find((s) => s.id === paperId);
    if (!slip) return;

    handleConfirmPick(paperId, studentNo, slip.giftCode);
  };

  // Update custom prize names
  const handleUpdatePrizes = (newPrizes: Record<number, string>) => {
    setGameState((prev) => ({
      ...prev,
      prizes: newPrizes,
    }));
  };

  // Reset & reshuffle game
  const handleResetGame = () => {
    const fresh = createNewGame(gameState.prizes);
    setGameState(fresh);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/70 via-purple-50/50 to-amber-50/70 text-slate-800 font-sans flex flex-col justify-between selection:bg-pink-200">
      {/* Top Header */}
      <Header
        onOpenKeypad={() => setIsKeypadOpen(true)}
        onOpenTeacherReport={() => setIsTeacherReportOpen(true)}
        pickedCount={pickedCount}
        totalCount={gameState.slips.length}
      />

      {/* Main 6x5 Grid Area */}
      <main className="flex-1 my-auto">
        <Grid slips={gameState.slips} onSelectSlip={handleSelectSlip} />
      </main>

      {/* Footer Info & Quick Action */}
      <footer className="py-4 text-center text-xs text-slate-500 font-medium px-4">
        <div className="max-w-xl mx-auto flex items-center justify-center gap-3">
          <span>🏫 학급담임과 함께하는 우리 반 두근두근 선물 뽑기</span>
        </div>
      </footer>

      {/* Student Pick Modal with 2s Suspense Reveal */}
      <PickModal
        slip={selectedSlip}
        prizes={gameState.prizes}
        existingStudentPickMap={existingStudentPickMap}
        onClose={() => setSelectedSlip(null)}
        onConfirmPick={handleConfirmPick}
      />

      {/* Quick Number Keypad Modal */}
      <NumberKeypadModal
        isOpen={isKeypadOpen}
        slips={gameState.slips}
        onClose={() => setIsKeypadOpen(false)}
        onSelectSlip={handleSelectSlip}
      />

      {/* Teacher Final Results & Excel Modal */}
      <TeacherReportModal
        isOpen={isTeacherReportOpen}
        state={gameState}
        onClose={() => setIsTeacherReportOpen(false)}
        onUpdatePrizes={handleUpdatePrizes}
        onResetGame={handleResetGame}
        onManualAssign={handleManualAssign}
      />
    </div>
  );
}
