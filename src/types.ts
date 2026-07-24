export interface PrizeInfo {
  code: number; // 1, 2, 3, 4
  name: string;
  icon: string;
  color: string;
  count: number;
}

export interface PaperSlip {
  id: number; // 1 to 30
  giftCode: number; // 1, 2, 3, 4
  isPicked: boolean;
  pickedByStudentNo?: number; // 1 to 30
  pickedAt?: string; // timestamp string
}

export interface StudentResult {
  studentNo: number; // 1 to 30
  paperId?: number; // paper slip number picked (1~30)
  giftCode?: number; // 1, 2, 3, 4
  giftName?: string;
  pickedAt?: string;
}

export interface GameState {
  slips: PaperSlip[];
  prizes: Record<number, string>; // code -> custom name
  results: Record<number, StudentResult>; // studentNo (1~30) -> StudentResult
  createdAt: string;
}
