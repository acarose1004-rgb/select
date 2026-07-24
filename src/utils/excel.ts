import * as XLSX from 'xlsx';
import { GameState } from '../types';

export function exportToExcel(state: GameState, customTitle = '우리반_선물뽑기_최종결과') {
  // Build array of 30 student entries
  const rows = [];

  for (let studentNo = 1; studentNo <= 30; studentNo++) {
    const res = state.results[studentNo];
    const paperIdStr = res?.paperId ? `${res.paperId}번 종이` : '미선택';
    const giftCodeStr = res?.giftCode ? `${res.giftCode}번 선물` : '-';
    const giftNameStr = res?.giftName || '-';
    const pickedAtStr = res?.pickedAt || '-';

    rows.push({
      '학생 번호': `${studentNo}번`,
      '뽑은 종이 번호': paperIdStr,
      '선물 번호': giftCodeStr,
      '선물 명칭': giftNameStr,
      '참여 일시': pickedAtStr,
    });
  }

  // Create worksheet directly from JSON rows
  const ws = XLSX.utils.json_to_sheet(rows);

  // Set column widths for clean formatting
  ws['!cols'] = [
    { wch: 12 }, // 학생 번호
    { wch: 16 }, // 뽑은 종이 번호
    { wch: 14 }, // 선물 번호
    { wch: 28 }, // 선물 명칭
    { wch: 24 }, // 참여 일시
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, '선물뽑기_최종결과');

  const fileName = `${customTitle}_${new Date().toISOString().slice(0, 10)}.xlsx`;
  XLSX.writeFile(wb, fileName);
}
