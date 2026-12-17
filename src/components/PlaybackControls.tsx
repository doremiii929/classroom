import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Captions,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import { SCRIPT_BEATS, ScriptBeat } from '../data/lessonScript';

interface PlaybackControlsProps {
  currentIndex: number;
  totalBeats: number;
  isPlaying: boolean;
  voiceEnabled: boolean;
  showStageDirection: boolean;
  questionsEnabled: boolean;
  isScriptOpen: boolean;
  playbackRate: number;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRestart: () => void;
  onSelectIndex: (index: number) => void;
  onToggleVoice: () => void;
  onToggleStageDirection: () => void;
  onToggleQuestions: () => void;
  onToggleScript: () => void;
  onChangeRate: (rate: number) => void;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  currentIndex,
  totalBeats,
  isPlaying,
  voiceEnabled,
  showStageDirection,
  questionsEnabled,
  isScriptOpen,
  playbackRate,
  onTogglePlay,
  onPrev,
  onNext,
  onRestart,
  onSelectIndex,
  onToggleVoice,
  onToggleStageDirection,
  onToggleQuestions,
  onToggleScript,
  onChangeRate,
}) => {
  const chapterBeats: { index: number; beat: ScriptBeat }[] = [];
  SCRIPT_BEATS.forEach((beat, idx) => {
    if (beat.chapter) {
      chapterBeats.push({ index: idx, beat });
    }
  });

  const progressPct = ((currentIndex + 1) / totalBeats) * 100;

  return (
    <div className="bg-white border border-[#E2DCD0] rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-[0_6px_24px_-12px_rgba(30,27,24,0.1)]">
      {/* Main Transport Controls First for Quick Touch Access on Phone/Tablet/Desktop */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 pb-3.5 border-b border-[#F0ECE3]">
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="inline-flex items-center justify-center gap-1 px-3 sm:px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#DDD6C8] bg-[#FAF8F4] text-[#1E1B18] text-xs sm:text-sm font-medium hover:bg-[#F0EBE1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer flex-1 sm:flex-none"
            title="上一句 (←)"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>上一句</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer flex-[1.35] sm:flex-none"
            title="播放 / 暫停 (空白鍵)"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>暫停</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>播放</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex === totalBeats - 1}
            className="inline-flex items-center justify-center gap-1 px-3 sm:px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#DDD6C8] bg-[#FAF8F4] text-[#1E1B18] text-xs sm:text-sm font-medium hover:bg-[#F0EBE1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer flex-1 sm:flex-none"
            title="下一句 (→)"
          >
            <span>下一句</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center justify-center p-2.5 min-h-[44px] min-w-[44px] rounded-xl border border-[#DDD6C8] bg-[#FAF8F4] text-[#575049] hover:bg-[#F0EBE1] hover:text-[#1E1B18] transition-colors shrink-0 cursor-pointer"
            title="從第一句重新播放"
            aria-label="從頭播放"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Auxiliary Toggles: Voice, Questions, Captions, Speed, Script Drawer */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={onToggleVoice}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 min-h-[40px] rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                voiceEnabled
                  ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF]'
                  : 'border-[#E2DCD0] bg-[#FAF8F4] text-[#6B635B] hover:text-[#1E1B18]'
              }`}
              title="開啟或關閉自然角色配音"
            >
              {voiceEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>{voiceEnabled ? '配音：開' : '配音：關'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleQuestions}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 min-h-[40px] rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                questionsEnabled
                  ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]'
                  : 'border-[#E2DCD0] bg-[#FAF8F4] text-[#6B635B] hover:text-[#1E1B18]'
              }`}
              title="每幕結束時顯示小小提問"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{questionsEnabled ? '幕末提問：開' : '幕末提問：關'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleStageDirection}
              className={`hidden min-[460px]:inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 min-h-[40px] rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showStageDirection
                  ? 'border-[#DDD6C8] bg-[#FAF8F4] text-[#1E1B18]'
                  : 'border-[#E2DCD0] bg-white text-[#78716C]'
              }`}
              title="顯示或隱藏動作提示（括號旁白）"
            >
              <Captions className="w-3.5 h-3.5" />
              <span>{showStageDirection ? '動作提示' : '隱藏提示'}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5 p-1 bg-[#F3EFE7] rounded-xl">
              {[
                { label: '慢', value: 0.85 },
                { label: '正常', value: 1 },
                { label: '快', value: 1.2 },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangeRate(opt.value)}
                  className={`px-2 py-1.5 text-xs rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    playbackRate === opt.value
                      ? 'bg-white text-[#1E1B18] font-semibold shadow-xs'
                      : 'text-[#6B635B] hover:text-[#1E1B18]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleScript}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isScriptOpen
                  ? 'border-[#1E1B18] bg-[#1E1B18] text-white'
                  : 'border-[#DDD6C8] bg-[#FAF8F4] text-[#1E1B18] hover:bg-[#EFECE6]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isScriptOpen ? '收合課文' : '展開課文'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress Scrubber & Chapter Shortcuts */}
      <div className="pt-3">
        <div className="flex items-center justify-between text-xs text-[#6B635B] mb-2">
          <span className="font-medium truncate">
            段落：{SCRIPT_BEATS[currentIndex]?.chapter ||
              chapterBeats
                .filter((c) => c.index <= currentIndex)
                .slice(-1)[0]?.beat.chapter ||
              '故事進行中'}
          </span>
          <span className="font-story-num shrink-0 ml-2">
            {currentIndex + 1} / {totalBeats} 句
          </span>
        </div>

        <div className="relative h-2.5 bg-[#EFECE6] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
          <input
            type="range"
            min={0}
            max={totalBeats - 1}
            value={currentIndex}
            onChange={(e) => onSelectIndex(Number(e.target.value))}
            aria-label="課文句數進度"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto pb-1">
          {chapterBeats.map(({ index, beat }) => {
            const isCurrentChapter =
              currentIndex >= index &&
              (chapterBeats.find((c) => c.index > index)?.index ?? totalBeats) >
                currentIndex;
            return (
              <button
                key={beat.id}
                type="button"
                onClick={() => onSelectIndex(index)}
                className={`px-2.5 py-1.5 text-xs rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrentChapter
                    ? 'bg-[#1E3A8A] text-white font-medium'
                    : 'bg-[#F5F2EB] text-[#575049] hover:bg-[#EAE4D8] hover:text-[#1E1B18]'
                }`}
              >
                {beat.chapter}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
