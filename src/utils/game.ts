import { GameState, PaperSlip } from '../types';

export const DEFAULT_PRIZES: Record<number, string> = {
  1: '✏️ 1번 선물: 학용품 & 귀여운 스티커',
  2: '🍪 2번 선물: 냠냠 맛있는 과자 세트',
  3: '🎟️ 3번 선물: 문화상품권 / 칭찬 쿠폰',
  4: '🎁 4번 선물: 두근두근 대박 럭키박스!',
};

export const PRIZE_META: Record<number, { title: string; color: string; badgeColor: string; bgGradient: string; icon: string }> = {
  1: {
    title: '1번 선물',
    color: 'text-blue-600',
    badgeColor: 'bg-blue-100 text-blue-700 border-blue-200',
    bgGradient: 'from-blue-50 to-indigo-50 border-blue-200',
    icon: '✏️',
  },
  2: {
    title: '2번 선물',
    color: 'text-amber-600',
    badgeColor: 'bg-amber-100 text-amber-700 border-amber-200',
    bgGradient: 'from-amber-50 to-orange-50 border-amber-200',
    icon: '🍪',
  },
  3: {
    title: '3번 선물',
    color: 'text-purple-600',
    badgeColor: 'bg-purple-100 text-purple-700 border-purple-200',
    bgGradient: 'from-purple-50 to-pink-50 border-purple-200',
    icon: '🎟️',
  },
  4: {
    title: '4번 선물',
    color: 'text-rose-600',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300 font-bold',
    bgGradient: 'from-rose-100 via-pink-100 to-amber-100 border-rose-300 shadow-md',
    icon: '🎁',
  },
};

/**
 * Creates a freshly shuffled set of 30 paper slips
 * - 20 of Code 1
 * - 5 of Code 2
 * - 3 of Code 3
 * - 2 of Code 4
 */
export function createNewGame(existingPrizes?: Record<number, string>): GameState {
  const codes: number[] = [
    ...Array(20).fill(1),
    ...Array(5).fill(2),
    ...Array(3).fill(3),
    ...Array(2).fill(4),
  ];

  // Fisher-Yates Shuffle algorithm
  for (let i = codes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [codes[i], codes[j]] = [codes[j], codes[i]];
  }

  const slips: PaperSlip[] = Array.from({ length: 30 }, (_, idx) => ({
    id: idx + 1, // 1 to 30
    giftCode: codes[idx],
    isPicked: false,
  }));

  return {
    slips,
    prizes: existingPrizes ? { ...existingPrizes } : { ...DEFAULT_PRIZES },
    results: {},
    createdAt: new Date().toISOString(),
  };
}

const LOCAL_STORAGE_KEY = 'CLASSROOM_GIFT_DRAW_STATE_V1';

export function loadGameState(): GameState {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.slips) && parsed.slips.length === 30) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load state from localStorage:', e);
  }
  return createNewGame();
}

export function saveGameState(state: GameState): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state to localStorage:', e);
  }
}
