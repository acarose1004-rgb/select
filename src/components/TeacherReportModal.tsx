import React, { useState } from 'react';
import {
  X,
  Download,
  ShieldCheck,
  RotateCcw,
  Edit3,
  Check,
  Award,
  Search,
  FileSpreadsheet,
  AlertTriangle,
} from 'lucide-react';
import { GameState } from '../types';
import { exportToExcel } from '../utils/excel';
import { playPopSound } from '../utils/sound';
import { PRIZE_META } from '../utils/game';

interface TeacherReportModalProps {
  isOpen: boolean;
  state: GameState;
  onClose: () => void;
  onUpdatePrizes: (newPrizes: Record<number, string>) => void;
  onResetGame: () => void;
  onManualAssign: (studentNo: number, paperId: number) => void;
}

export const TeacherReportModal: React.FC<TeacherReportModalProps> = ({
  isOpen,
  state,
  onClose,
  onUpdatePrizes,
  onResetGame,
  onManualAssign,
}) => {
  const [activeTab, setActiveTab] = useState<'TABLE' | 'PRIZE_EDIT' | 'RESET'>('TABLE');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingPrizes, setEditingPrizes] = useState<Record<number, string>>({ ...state.prizes });
  const [prizesSavedMessage, setPrizesSavedMessage] = useState(false);

  // Manual assign state
  const [manualStudent, setManualStudent] = useState<number>(1);
  const [manualPaper, setManualPaper] = useState<number>(1);

  if (!isOpen) return null;

  // Count statistics
  const totalPicked = Object.keys(state.results).length;

  const handleExcelExport = () => {
    playPopSound();
    exportToExcel(state, '우리반_선물뽑기_최종결과');
  };

  const handleSavePrizes = () => {
    playPopSound();
    onUpdatePrizes(editingPrizes);
    setPrizesSavedMessage(true);
    setTimeout(() => setPrizesSavedMessage(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-4 border-indigo-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-yellow-300" />
            <div>
              <h3 className="text-lg sm:text-xl font-bold font-serif">
                교사 전용 관리 & 최종 결과 리포트
              </h3>
              <p className="text-xs text-indigo-100">
                1번부터 30번 학생 선물 매칭 내역 및 Excel 다운로드
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playPopSound();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between px-6 py-2.5 bg-slate-100 border-b border-slate-200 shrink-0 overflow-x-auto gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => {
                playPopSound();
                setActiveTab('TABLE');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'TABLE'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>학생 결과 표 (1~30번)</span>
            </button>

            <button
              onClick={() => {
                playPopSound();
                setActiveTab('PRIZE_EDIT');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'PRIZE_EDIT'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>선물 이름 수정</span>
            </button>

            <button
              onClick={() => {
                playPopSound();
                setActiveTab('RESET');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'RESET'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-white hover:bg-slate-200 text-rose-700 border border-rose-200'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>새 게임 초기화</span>
            </button>
          </div>

          {/* Excel Export Button Always Available */}
          <button
            onClick={handleExcelExport}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Excel (.xlsx) 다운로드</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* TAB 1: Student Match Table */}
          {activeTab === 'TABLE' && (
            <div className="space-y-4">
              {/* Filter and stats */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-indigo-50/60 p-3 rounded-2xl border border-indigo-100">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-indigo-600" />
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    전체 참여현황: <strong className="text-indigo-600 font-black">{totalPicked}명</strong> / 30명 완료
                  </span>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="학생 번호/선물 검색..."
                    className="pl-9 pr-3 py-1.5 bg-white rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  />
                </div>
              </div>

              {/* 1 ~ 30 Student Results Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <th className="py-3 px-4">학생 번호</th>
                      <th className="py-3 px-4">뽑은 종이 번호</th>
                      <th className="py-3 px-4">선물 번호</th>
                      <th className="py-3 px-4">선물 명칭</th>
                      <th className="py-3 px-4 text-right">참여 일시</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {Array.from({ length: 30 }, (_, i) => i + 1)
                      .filter((sNo) => {
                        if (!searchTerm) return true;
                        const res = state.results[sNo];
                        const text = `${sNo}번 ${res?.paperId || ''} ${res?.giftCode || ''} ${res?.giftName || ''}`;
                        return text.includes(searchTerm);
                      })
                      .map((studentNo) => {
                        const res = state.results[studentNo];
                        const isPicked = !!res;
                        const meta = res?.giftCode ? PRIZE_META[res.giftCode] : null;

                        return (
                          <tr
                            key={studentNo}
                            className={isPicked ? 'bg-indigo-50/30 hover:bg-indigo-50/60' : 'hover:bg-slate-50'}
                          >
                            <td className="py-3 px-4 font-bold text-slate-900">
                              {studentNo}번 학생
                            </td>
                            <td className="py-3 px-4">
                              {res ? (
                                <span className="inline-flex items-center gap-1 font-bold text-slate-800 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
                                  📄 {res.paperId}번 종이
                                </span>
                              ) : (
                                <span className="text-slate-400 italic">미선택</span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              {meta && res ? (
                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold border ${meta.badgeColor}`}>
                                  {meta.icon} {res.giftCode}번 선물
                                </span>
                              ) : (
                                <span className="text-slate-400">-</span>
                              )}
                            </td>
                            <td className="py-3 px-4 font-bold text-slate-800">
                              {res?.giftName || <span className="text-slate-400 font-normal">아직 뽑지 않음</span>}
                            </td>
                            <td className="py-3 px-4 text-right text-xs text-slate-500 font-mono">
                              {res?.pickedAt ? res.pickedAt.slice(11, 19) : '-'}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>

              {/* Manual Assign Helper for Teacher */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <h5 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Edit3 className="w-3.5 h-3.5 text-indigo-600" /> 교사 수동 지정 기능 (결석생 등 직접 등록 시)
                </h5>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={manualStudent}
                    onChange={(e) => setManualStudent(Number(e.target.value))}
                    className="px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-bold"
                  >
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={num}>
                        {num}번 학생
                      </option>
                    ))}
                  </select>

                  <select
                    value={manualPaper}
                    onChange={(e) => setManualPaper(Number(e.target.value))}
                    className="px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-bold"
                  >
                    {state.slips.map((slip) => (
                      <option key={slip.id} value={slip.id} disabled={slip.isPicked}>
                        {slip.id}번 종이 {slip.isPicked ? '(이미 뽑힘)' : ''}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={() => {
                      playPopSound();
                      onManualAssign(manualStudent, manualPaper);
                    }}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    수동 등록하기
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Edit Prize Descriptions */}
          {activeTab === 'PRIZE_EDIT' && (
            <div className="space-y-5 max-w-xl mx-auto">
              <div className="text-center">
                <h4 className="text-lg font-bold text-slate-800">선물 명칭 및 구성 수정</h4>
                <p className="text-xs text-slate-500">
                  1번, 2번, 3번, 4번 선물에 해당하는 학용품/상품명을 반 사정에 맞게 변경하세요.
                </p>
              </div>

              {prizesSavedMessage && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-xl flex items-center justify-center gap-2 font-bold animate-fadeIn">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>선물 설정이 성공적으로 저장되었습니다!</span>
                </div>
              )}

              <div className="space-y-3">
                {[1, 2, 3, 4].map((code) => {
                  const meta = PRIZE_META[code];
                  const counts: Record<number, number> = { 1: 20, 2: 5, 3: 3, 4: 2 };

                  return (
                    <div
                      key={code}
                      className={`p-4 rounded-2xl border-2 bg-gradient-to-r ${meta.bgGradient} flex flex-col gap-1.5`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className={`flex items-center gap-1 ${meta.color}`}>
                          {meta.icon} {meta.title} (총 {counts[code]}개 수량)
                        </span>
                      </div>
                      <input
                        type="text"
                        value={editingPrizes[code] || ''}
                        onChange={(e) =>
                          setEditingPrizes({
                            ...editingPrizes,
                            [code]: e.target.value,
                          })
                        }
                        className="px-3 py-2 bg-white rounded-xl border border-slate-200 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        placeholder={`${code}번 선물 이름 입력`}
                      />
                    </div>
                  );
                })}
              </div>

              <button
                onClick={handleSavePrizes}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                <span>선물 설정 저장하기</span>
              </button>
            </div>
          )}

          {/* TAB 3: Reset Game */}
          {activeTab === 'RESET' && (
            <div className="py-6 max-w-lg mx-auto text-center space-y-5">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto text-rose-600">
                <AlertTriangle className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-xl font-bold text-slate-800">새 게임 초기화 (셔플)</h4>
                <p className="text-xs text-slate-500 mt-1">
                  모든 30개 종이의 선물 배치를 랜덤으로 다시 섞고, 학생들의 뽑기 기록을 모두 초기화합니다.
                </p>
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-800 text-left space-y-1">
                <p className="font-bold">⚠️ 주의사항:</p>
                <p>• 1번 선물 20개, 2번 선물 5개, 3번 선물 3개, 4번 선물 2개가 무작위로 다시 30개 종이에 세팅됩니다.</p>
                <p>• 기존에 뽑은 내역이 사라지므로 필요 시 먼저 엑셀 파일로 결과를 다운로드하세요.</p>
              </div>

              <button
                onClick={() => {
                  playPopSound();
                  onResetGame();
                  onClose();
                }}
                className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-black text-base rounded-2xl shadow-xl transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>네, 새 게임으로 초기화합니다</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
