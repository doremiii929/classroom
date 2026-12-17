import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { LESSON_META, SCRIPT_BEATS, ScriptBeat, Speaker } from '../data/lessonScript';

interface ScriptPanelProps {
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

const SPEAKER_TEXT_COLOR: Record<Speaker, string> = {
  旁白: 'text-[#575049]',
  愛麗絲: 'text-[#1D4ED8]',
  小門: 'text-[#B45309]',
  三腳桌: 'text-[#047857]',
  兔子先生: 'text-[#A16207]',
};

export const ScriptPanel: React.FC<ScriptPanelProps> = ({
  currentIndex,
  onSelectIndex,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'script' | 'characters'>('script');
  const listContainerRef = useRef<HTMLDivElement | null>(null);
  const activeItemRef = useRef<HTMLButtonElement | null>(null);
  const currentBeat: ScriptBeat = SCRIPT_BEATS[currentIndex];

  // Scroll ONLY the internal list container (never scroll the outer browser window away from the 4:3 stage!)
  useEffect(() => {
    if (
      activeTab === 'script' &&
      listContainerRef.current &&
      activeItemRef.current
    ) {
      const container = listContainerRef.current;
      const item = activeItemRef.current;
      const itemTop = item.offsetTop;
      const itemBottom = itemTop + item.offsetHeight;
      const viewTop = container.scrollTop;
      const viewBottom = viewTop + container.clientHeight;

      if (itemTop < viewTop + 12) {
        container.scrollTo({ top: Math.max(0, itemTop - 12), behavior: 'smooth' });
      } else if (itemBottom > viewBottom - 12) {
        container.scrollTo({
          top: itemBottom - container.clientHeight + 12,
          behavior: 'smooth',
        });
      }
    }
  }, [currentIndex, activeTab]);

  const aliceHeightNum =
    currentBeat.aliceHeight === 'tiny_25cm'
      ? 25
      : currentBeat.aliceHeight === 'giant_275cm'
        ? 275
        : 135;

  const aliceHeightBarPct =
    currentBeat.aliceHeight === 'tiny_25cm'
      ? 12
      : currentBeat.aliceHeight === 'giant_275cm'
        ? 100
        : 52;

  return (
    <aside className="bg-white border border-[#E2DCD0] rounded-xl sm:rounded-2xl flex flex-col overflow-hidden shadow-[0_6px_24px_-12px_rgba(30,27,24,0.08)] max-h-[420px] lg:max-h-none lg:h-[640px]">
      {/* Segmented Tab Switch + Close Button */}
      <div className="p-3 border-b border-[#EFECE6] bg-[#FAF8F4] flex items-center gap-2">
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#EAE4D8] rounded-xl flex-1">
          <button
            type="button"
            onClick={() => setActiveTab('script')}
            className={`py-2 px-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'script'
                ? 'bg-white text-[#1E1B18] shadow-xs'
                : 'text-[#6B635B] hover:text-[#1E1B18]'
            }`}
          >
            課文劇本（點擊跳句）
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('characters')}
            className={`py-2 px-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'characters'
                ? 'bg-white text-[#1E1B18] shadow-xs'
                : 'text-[#6B635B] hover:text-[#1E1B18]'
            }`}
          >
            角色與身高變化
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg text-[#6B635B] hover:text-[#1E1B18] hover:bg-[#EAE4D8] transition-colors shrink-0 cursor-pointer"
          aria-label="收合課文面板"
          title="收合課文面板"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {activeTab === 'script' ? (
        <div
          ref={listContainerRef}
          className="relative flex-1 overflow-y-auto divide-y divide-[#F3EFE7] px-3 py-2"
        >
          {SCRIPT_BEATS.map((beat, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={beat.id}
                ref={isActive ? activeItemRef : null}
                type="button"
                onClick={() => onSelectIndex(idx)}
                className={`w-full text-left px-3 py-3 rounded-xl transition-colors cursor-pointer my-0.5 ${
                  isActive
                    ? 'bg-[#EFF6FF] ring-1 ring-[#BFDBFE]'
                    : 'hover:bg-[#FAF8F4]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="font-story-num text-[#8C8379]">
                      {String(beat.id).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="text-[#C7BFB4]">·</span>
                    <span className={`font-bold ${SPEAKER_TEXT_COLOR[beat.speaker]}`}>
                      {beat.speaker}
                    </span>
                    {beat.stageDirection && (
                      <>
                        <span aria-hidden="true" className="text-[#C7BFB4]">·</span>
                        <span className="text-[#78716C]">（{beat.stageDirection}）</span>
                      </>
                    )}
                  </div>
                  {isActive && (
                    <span className="text-[11px] font-semibold text-[#1D4ED8] whitespace-nowrap shrink-0">
                      目前句
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm leading-relaxed ${
                    isActive ? 'text-[#1E1B18] font-medium' : 'text-[#443E38]'
                  }`}
                >
                  {beat.text}
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#EAE4D8]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#575049]">
                愛麗絲目前身高變化
              </span>
              <span className="font-story-num text-base font-bold text-[#1D4ED8]">
                {aliceHeightNum} 公分
              </span>
            </div>
            <div className="h-3 bg-[#E7E2D8] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2563EB] rounded-full transition-all duration-700"
                style={{ width: `${aliceHeightBarPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-[#78716C] mt-1.5 font-story-num">
              <span>25 cm（喝果汁）</span>
              <span>135 cm（原形）</span>
              <span>275 cm（吃蛋糕）</span>
            </div>
          </div>

          <div className="divide-y divide-[#EFECE6]">
            {LESSON_META.characters.map((char) => {
              const isSpeakingNow = currentBeat.speaker === char.name;
              return (
                <div key={char.name} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: char.accent }}
                        aria-hidden="true"
                      />
                      <span className="font-bold text-sm text-[#1E1B18]">
                        {char.name}
                      </span>
                      <span className="text-xs text-[#78716C]">
                        {char.role}
                      </span>
                    </div>
                    {isSpeakingNow && (
                      <span className="text-xs font-semibold text-[#1D4ED8]">
                        目前台詞
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#6B635B] mb-1">{char.heightNote}</p>
                  <p className="text-xs text-[#443E38] leading-relaxed">
                    {char.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
};
