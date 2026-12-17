import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle, ArrowRight } from 'lucide-react';
import { SceneQuestion, ScriptBeat, Speaker } from '../../data/lessonScript';
import { AliceCharacter } from './AliceCharacter';
import { LittleDoorCharacter } from './LittleDoorCharacter';
import { ThreeLeggedTableCharacter } from './ThreeLeggedTableCharacter';
import { WhiteRabbitCharacter } from './WhiteRabbitCharacter';

interface StageCanvasProps {
  beat: ScriptBeat;
  isPlaying: boolean;
  audioProgress: number; // 0..1
  showStageDirection: boolean;
  activeQuestion: SceneQuestion | null;
  isLastBeat: boolean;
  onDismissQuestion: (advanceNext: boolean) => void;
  onOpenQuestion?: () => void;
}

interface InteractionBubble {
  id: number;
  x: number;
  y: number;
  title: string;
  message: string;
}

const SPEAKER_BADGE_COLORS: Record<Speaker, string> = {
  旁白: '#94A3B8',
  愛麗絲: '#60A5FA',
  小門: '#F59E0B',
  三腳桌: '#34D399',
  兔子先生: '#FACC15',
};

function computeCharThresholds(text: string): number[] {
  const chars = Array.from(text);
  const weights = chars.map((ch) => {
    if ('。？！'.includes(ch)) return 2.4;
    if ('，、：「」…'.includes(ch)) return 1.5;
    return 1.0;
  });
  const total = weights.reduce((acc, w) => acc + w, 0) || 1;
  let running = 0;
  return weights.map((w) => {
    const start = running / total;
    running += w;
    return start;
  });
}

export const StageCanvas: React.FC<StageCanvasProps> = ({
  beat,
  isPlaying,
  audioProgress,
  showStageDirection,
  activeQuestion,
  isLastBeat,
  onDismissQuestion,
  onOpenQuestion,
}) => {
  const [bubble, setBubble] = useState<InteractionBubble | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [shuffledQuiz, setShuffledQuiz] = useState<{
    options: string[];
    correctIndex: number;
  } | null>(null);

  useEffect(() => {
    if (!bubble) return;
    const timer = window.setTimeout(() => setBubble(null), 2600);
    return () => window.clearTimeout(timer);
  }, [bubble]);

  useEffect(() => {
    setBubble(null);
  }, [beat.id]);

  useEffect(() => {
    setSelectedOption(null);
    if (!activeQuestion) {
      setShuffledQuiz(null);
      return;
    }
    const items = activeQuestion.options.map((text, idx) => ({
      text,
      isCorrect: idx === activeQuestion.correctIndex,
    }));
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    setShuffledQuiz({
      options: items.map((item) => item.text),
      correctIndex: items.findIndex((item) => item.isCorrect),
    });
  }, [activeQuestion]);

  const triggerBubble = (x: number, y: number, title: string, message: string) => {
    setBubble({ id: Date.now(), x, y, title, message });
  };

  const chars = useMemo(() => Array.from(beat.text), [beat.text]);
  const thresholds = useMemo(() => computeCharThresholds(beat.text), [beat.text]);

  // Scale progress slightly so the last character finishes cleanly just before clip end
  const effectiveProgress = Math.min(audioProgress / 0.94, 1);

  const floorY = 472;

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-[#16131C] border border-[#DED8CC] shadow-[0_20px_50px_-15px_rgba(24,20,16,0.28)] select-none">
      {/* 4:3 Vector Theater Canvas */}
      <svg
        viewBox="0 0 800 600"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
        onClick={() => setBubble(null)}
      >
        <defs>
          <radialGradient id="hallGlow" cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#3B2F4A" />
            <stop offset="55%" stopColor="#241C30" />
            <stop offset="100%" stopColor="#14101B" />
          </radialGradient>

          <linearGradient id="summerSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>

          <radialGradient id="tunnelDepth" cx="50%" cy="54%" r="58%">
            <stop offset="0%" stopColor="#0F0B16" />
            <stop offset="48%" stopColor="#2E203C" />
            <stop offset="100%" stopColor="#4A2E20" />
          </radialGradient>

          <radialGradient id="sconceGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="stageSpotlight" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.22" />
            <stop offset="85%" stopColor="#FEF3C7" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {beat.scene === 'rabbit_hole_fall' ? (
          <g>
            <rect width="800" height="600" fill="url(#tunnelDepth)" />

            <g transform="translate(400, 325)">
              <g className="anim-tunnel-spin">
                <ellipse cx="0" cy="0" rx="340" ry="260" fill="none" stroke="#6B442A" strokeWidth="20" strokeDasharray="48 26" opacity="0.45" />
                <ellipse cx="0" cy="0" rx="255" ry="195" fill="none" stroke="#53355E" strokeWidth="16" strokeDasharray="36 22" opacity="0.55" />
                <ellipse cx="0" cy="0" rx="175" ry="134" fill="none" stroke="#784E32" strokeWidth="12" strokeDasharray="24 18" opacity="0.6" />
                <ellipse cx="0" cy="0" rx="100" ry="76" fill="none" stroke="#3F284D" strokeWidth="8" strokeDasharray="16 12" opacity="0.7" />
              </g>
            </g>

            <g>
              <path
                d="M 0 0 L 340 0 Q 260 95 140 120 Q 55 135 0 180 Z"
                fill="url(#summerSky)"
                opacity="0.92"
              />
              <path d="M 0 115 Q 90 95 180 122 Q 90 140 0 175 Z" fill="#4ADE80" />
              <path d="M 28 118 L 36 42 L 56 42 L 62 118 Z" fill="#78350F" />
              <circle cx="48" cy="34" r="36" fill="#16A34A" />
              <circle cx="22" cy="48" r="26" fill="#22C55E" />
              <circle cx="76" cy="46" r="28" fill="#15803D" />
              <ellipse cx="105" cy="112" rx="14" ry="7" fill="#F472B6" />
              <circle cx="104" cy="96" r="9" fill="#FDE4D0" />
              <rect x="93" y="106" width="16" height="10" rx="2" fill="#FFFBEB" stroke="#92400E" strokeWidth="1" />
            </g>

            <g className="anim-float-slow">
              <g transform="translate(110, 290) rotate(-8)">
                <rect x="-35" y="0" width="70" height="8" rx="2" fill="#92400E" />
                <rect x="-24" y="-22" width="12" height="22" rx="1" fill="#EF4444" />
                <rect x="-10" y="-26" width="12" height="26" rx="1" fill="#3B82F6" />
                <rect x="6" y="-18" width="18" height="18" rx="3" fill="#F59E0B" />
              </g>
              <g transform="translate(675, 225) rotate(12)">
                <ellipse cx="0" cy="12" rx="24" ry="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                <path d="M -14 -8 L 14 -8 L 10 10 L -10 10 Z" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
                <path d="M 13 -4 C 22 -4 22 6 11 6" fill="none" stroke="#D97706" strokeWidth="2" />
              </g>
              <g transform="translate(160, 440) rotate(14)">
                <circle cx="0" cy="0" r="22" fill="#FDE047" stroke="#92400E" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="17" fill="#FFFDF7" />
                <line x1="0" y1="0" x2="0" y2="-11" stroke="#1E1B18" strokeWidth="2" strokeLinecap="round" />
                <line x1="0" y1="0" x2="8" y2="4" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
              </g>
              <g transform="translate(645, 390) rotate(-14)">
                <path d="M -22 0 Q -11 -8 0 0 Q 11 -8 22 0 L 22 18 Q 11 10 0 18 Q -11 10 -22 18 Z" fill="#FFFDF7" stroke="#64748B" strokeWidth="1.5" />
              </g>
            </g>

            <WhiteRabbitCharacter
              x={515}
              y={355}
              rabbitState="running_watch"
              isSpeaking={false}
              isPlaying={isPlaying}
              fanState="hidden"
              scale={1.08}
              onInteract={() =>
                triggerBubble(515, 240, '兔子先生', '穿鵝黃色背心、拿著懷錶，趕時間中！')
              }
            />

            <AliceCharacter
              x={290}
              y={340}
              heightState="normal"
              pose="falling"
              isSpeaking={false}
              isPlaying={isPlaying}
              juiceState="hidden"
              cakeState="hidden"
              keyLocation="hidden"
              fanState="hidden"
              onInteract={() =>
                triggerBubble(290, 155, '愛麗絲', '為了追兔子先生，掉進深不見底的兔子洞！')
              }
            />
          </g>
        ) : (
          <g>
            <rect width="800" height="600" fill="url(#hallGlow)" />
            <path d="M 0 0 L 800 0 L 800 472 L 0 472 Z" fill="url(#hallGlow)" />
            <path d="M 70 472 L 70 165 A 120 120 0 0 1 310 165 L 310 472" fill="none" stroke="#443856" strokeWidth="6" opacity="0.55" />
            <path d="M 310 472 L 310 140 A 145 145 0 0 1 600 140 L 600 472" fill="none" stroke="#443856" strokeWidth="6" opacity="0.55" />

            <g opacity="0.68">
              <path d="M 65 472 L 65 370 A 28 28 0 0 1 121 370 L 121 472 Z" fill="#5C3A21" stroke="#29180D" strokeWidth="2" />
              <circle cx="110" cy="426" r="3.5" fill="#FACC15" />

              <path d="M 412 472 L 412 396 A 22 22 0 0 1 456 396 L 456 472 Z" fill="#6D4427" stroke="#29180D" strokeWidth="2" />
              <circle cx="447" cy="436" r="3" fill="#FACC15" />

              <path d="M 728 472 L 728 362 A 30 30 0 0 1 788 362 L 788 472 Z" fill="#5C3A21" stroke="#29180D" strokeWidth="2" />
              <circle cx="740" cy="420" r="3.5" fill="#FACC15" />
            </g>

            <g>
              <circle cx="110" cy="190" r="65" fill="url(#sconceGlow)" />
              <rect x="103" y="182" width="14" height="22" rx="4" fill="#FEF08A" stroke="#D97706" strokeWidth="1.5" />
              <circle cx="670" cy="180" r="65" fill="url(#sconceGlow)" />
              <rect x="663" y="172" width="14" height="22" rx="4" fill="#FEF08A" stroke="#D97706" strokeWidth="1.5" />
            </g>

            <polygon points="240,0 560,0 710,480 90,480" fill="url(#stageSpotlight)" />

            <g transform="translate(26, 130)" opacity="0.58">
              <line x1="0" y1="0" x2="0" y2="342" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="-5" y1="36" x2="6" y2="36" stroke="#FBBF24" strokeWidth="2" />
              <text x="10" y="40" fontSize="10" fill="#FDE68A" className="font-story-num">275 cm</text>
              <line x1="-5" y1="176" x2="6" y2="176" stroke="#93C5FD" strokeWidth="2" />
              <text x="10" y="180" fontSize="10" fill="#BFDBFE" className="font-story-num">135 cm</text>
              <line x1="-5" y1="296" x2="6" y2="296" stroke="#6EE7B7" strokeWidth="2" />
              <text x="10" y="300" fontSize="10" fill="#A7F3D0" className="font-story-num">25 cm</text>
            </g>

            <g>
              <rect x="0" y={floorY} width="800" height="128" fill="#2A2438" />
              {Array.from({ length: 10 }).map((_, i) => {
                const xTop = i * 88 - 20;
                const xBot = (i - 4.5) * 140 + 400;
                return (
                  <line
                    key={`tile-v-${i}`}
                    x1={xTop}
                    y1={floorY}
                    x2={xBot}
                    y2={600}
                    stroke="#3F3654"
                    strokeWidth="1.5"
                  />
                );
              })}
              <line x1="0" y1={floorY} x2="800" y2={floorY} stroke="#5B4E75" strokeWidth="2" />
              <line x1="0" y1={floorY + 26} x2="800" y2={floorY + 26} stroke="#3F3654" strokeWidth="1.5" />
              <line x1="0" y1={floorY + 60} x2="800" y2={floorY + 60} stroke="#3F3654" strokeWidth="1.5" />
            </g>

            {(beat.alicePose === 'cry' || (beat.id >= 16 && beat.id <= 19)) && (
              <ellipse
                cx={beat.aliceX}
                cy={floorY + 6}
                rx="38"
                ry="8"
                fill="#60A5FA"
                opacity="0.38"
              />
            )}

            <LittleDoorCharacter
              x={628}
              y={floorY}
              doorState={beat.doorState}
              isSpeaking={beat.speaker === '小門'}
              isPlaying={isPlaying}
              onInteract={() =>
                triggerBubble(
                  600,
                  375,
                  '小門',
                  beat.doorState === 'unlocked_ajar'
                    ? '門鎖打開了，後面就是美麗的花園！'
                    : '「別再轉我的鼻子啦！這裡的門都是上鎖的。」'
                )
              }
            />

            <ThreeLeggedTableCharacter
              x={195}
              y={floorY}
              tableState={beat.tableState}
              isSpeaking={beat.speaker === '三腳桌'}
              isPlaying={isPlaying}
              keyLocation={beat.keyLocation}
              juiceState={beat.juiceState}
              cakeState={beat.cakeState}
              onInteractTable={() =>
                triggerBubble(
                  195,
                  300,
                  '三腳桌',
                  '穩重又溫柔的三腳桌，頭上擺著金鑰匙與果汁。'
                )
              }
              onInteractKey={() =>
                triggerBubble(
                  170,
                  305,
                  '金鑰匙',
                  '用來打開小門鎖的金鑰匙！'
                )
              }
              onInteractJuice={() =>
                triggerBubble(
                  225,
                  305,
                  '神奇果汁',
                  '沒有毒物標示，喝下它會讓人變小成 25 公分！'
                )
              }
              onInteractCake={() =>
                triggerBubble(
                  265,
                  400,
                  '「吃我」蛋糕',
                  '桌邊小盒子裡的蛋糕，吃下後會長高成兩百七十幾公分！'
                )
              }
            />

            {beat.fanState === 'floor' && (
              <g
                transform={`translate(455, ${floorY + 2}) rotate(15)`}
                onClick={(e) => {
                  e.stopPropagation();
                  triggerBubble(455, 420, '兔子先生的扇子', '兔子先生嚇了一跳掉下的扇子，搖一搖能讓人變小！');
                }}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 0 0 L -18 -20 A 26 26 0 0 1 18 -20 Z"
                  fill="#FEF08A"
                  stroke="#D97706"
                  strokeWidth="1.6"
                />
                <circle cx="0" cy="-10" r="22" fill="none" stroke="#FDE047" strokeWidth="1.2" className="anim-sparkle" />
              </g>
            )}

            <AliceCharacter
              x={beat.aliceX}
              y={floorY}
              heightState={beat.aliceHeight}
              pose={beat.alicePose}
              isSpeaking={beat.speaker === '愛麗絲'}
              isPlaying={isPlaying}
              juiceState={beat.juiceState}
              cakeState={beat.cakeState}
              keyLocation={beat.keyLocation}
              fanState={beat.fanState}
              onInteract={() => {
                const heightLabel =
                  beat.aliceHeight === 'tiny_25cm'
                    ? '25 公分'
                    : beat.aliceHeight === 'giant_275cm'
                      ? '275 公分'
                      : '135 公分';
                triggerBubble(
                  beat.aliceX,
                  beat.aliceHeight === 'tiny_25cm'
                    ? 400
                    : beat.aliceHeight === 'giant_275cm'
                      ? 145
                      : 275,
                  `愛麗絲（目前身高約 ${heightLabel}）`,
                  beat.stageDirection
                    ? `正在「${beat.stageDirection}」`
                    : '好奇又堅定地尋找兔子先生！'
                );
              }}
            />

            <WhiteRabbitCharacter
              x={beat.rabbitState === 'startled_drop' ? 535 : 490}
              y={floorY + 6}
              rabbitState={beat.rabbitState}
              isSpeaking={beat.speaker === '兔子先生'}
              isPlaying={isPlaying}
              fanState={beat.fanState}
              scale={0.9}
              onInteract={() =>
                triggerBubble(490, 360, '兔子先生', '「遲到了！遲到了！以免夫人等太久！」')
              }
            />
          </g>
        )}

        {bubble && (
          <g
            transform={`translate(${Math.min(Math.max(bubble.x, 150), 650)}, ${Math.max(bubble.y, 65)})`}
            style={{ pointerEvents: 'none' }}
          >
            <rect
              x="-135"
              y="-52"
              width="270"
              height="48"
              rx="10"
              fill="#FFFDF9"
              stroke="#D6CFC2"
              strokeWidth="1.5"
            />
            <polygon points="-7,-4 7,-4 0,5" fill="#FFFDF9" />
            <text
              x="0"
              y="-32"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#1E3A8A"
            >
              {bubble.title}
            </text>
            <text
              x="0"
              y="-14"
              textAnchor="middle"
              fontSize="11.5"
              fill="#332E2A"
            >
              {bubble.message}
            </text>
          </g>
        )}
      </svg>

      {/* Top Subtle Overlay */}
      <div className="absolute top-0 inset-x-0 flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-b from-[#121016]/75 via-[#121016]/35 to-transparent text-white/90 text-[11px] sm:text-xs">
        <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-none truncate">
          <span className="font-medium tracking-wide text-amber-200/95">
            地點：{beat.scene === 'rabbit_hole_fall' ? '樹下 → 兔子洞' : '兔子洞'}
          </span>
          <span aria-hidden="true" className="text-white/40 hidden sm:inline">·</span>
          <span className="text-white/85 hidden sm:inline">點擊角色或道具可互動</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {beat.sceneQuestion && onOpenQuestion && !activeQuestion && (
            <button
              type="button"
              onClick={onOpenQuestion}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-400/90 hover:bg-amber-300 text-[#1E1B18] text-[11px] font-bold transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3 h-3" />
              <span>小提問</span>
            </button>
          )}
          <span className="font-story-num font-medium tracking-wide text-white/90 pointer-events-none">
            第 {beat.id} / 28 句
          </span>
        </div>
      </div>

      {/* Bottom Read-Along Karaoke Subtitle Overlay (Strictly inside 4:3 frame) */}
      <div className="absolute bottom-0 inset-x-0 px-3.5 sm:px-5 pt-10 sm:pt-12 pb-3 sm:pb-4 bg-gradient-to-t from-[#100D16]/95 via-[#100D16]/86 to-transparent">
        <div className="flex flex-col gap-1 sm:gap-1.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span
              className="inline-block w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: SPEAKER_BADGE_COLORS[beat.speaker] }}
              aria-hidden="true"
            />
            <span
              className="font-bold tracking-wide"
              style={{ color: SPEAKER_BADGE_COLORS[beat.speaker] }}
            >
              {beat.speaker}
            </span>
            {showStageDirection && beat.stageDirection && (
              <>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="text-amber-200/90 text-[11px] sm:text-xs font-medium truncate">
                  （{beat.stageDirection}）
                </span>
              </>
            )}
          </div>

          {/* Character-by-character synchronized karaoke subtitle */}
          <p
            key={beat.id}
            className="text-sm min-[400px]:text-[15px] sm:text-lg md:text-[19px] leading-snug sm:leading-relaxed font-medium tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
          >
            {chars.map((ch, idx) => {
              const startThreshold = thresholds[idx];
              const nextThreshold = thresholds[idx + 1] ?? 1.01;
              const isSpoken = effectiveProgress > startThreshold && audioProgress > 0.005;
              const isCurrent =
                isPlaying &&
                effectiveProgress >= startThreshold &&
                effectiveProgress < nextThreshold &&
                audioProgress > 0.005;

              return (
                <span
                  key={idx}
                  className={
                    isCurrent
                      ? 'text-[#FEF08A] font-bold drop-shadow-[0_0_8px_rgba(250,204,21,0.85)]'
                      : isSpoken
                        ? 'text-[#FDE047] font-semibold transition-colors duration-100'
                        : 'text-white/90 transition-colors duration-100'
                  }
                >
                  {ch}
                </span>
              );
            })}
          </p>
        </div>
      </div>

      {/* End-of-Scene Comprehension Mini-Question Modal inside 4:3 frame */}
      {activeQuestion && shuffledQuiz && (
        <div className="absolute inset-0 z-20 flex items-center justify-center p-3 sm:p-6 bg-[#120F18]/78 backdrop-blur-[2px]">
          <div className="w-full max-w-[500px] max-h-full overflow-y-auto rounded-2xl bg-[#FFFDF9] border border-[#E2DCD0] p-4 sm:p-5 shadow-2xl text-[#1E1B18]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>{activeQuestion.sceneTitle} · 小小提問</span>
              </div>
              <button
                type="button"
                onClick={() => onDismissQuestion(true)}
                className="text-xs text-[#78716C] hover:text-[#1E1B18] underline underline-offset-2 cursor-pointer"
              >
                略過提問
              </button>
            </div>

            <h3 className="text-sm sm:text-base font-bold leading-snug mb-3 text-[#1E1B18]">
              {activeQuestion.question}
            </h3>

            <div className="space-y-2 mb-3">
              {shuffledQuiz.options.map((opt, idx) => {
                const isChosen = selectedOption === idx;
                const isCorrect = idx === shuffledQuiz.correctIndex;
                const hasAnswered = selectedOption !== null;

                let btnStyle =
                  'border-[#DDD6C8] bg-[#FAF8F4] hover:bg-[#F1ECE2] text-[#1E1B18]';
                if (hasAnswered) {
                  if (isCorrect) {
                    btnStyle =
                      'border-[#059669] bg-[#ECFDF5] text-[#065F46] font-semibold';
                  } else if (isChosen) {
                    btnStyle =
                      'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]';
                  } else {
                    btnStyle =
                      'border-[#E7E2D8] bg-[#FAF8F4] text-[#78716C] opacity-75';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs sm:text-sm leading-snug transition-colors flex items-start gap-2 cursor-pointer ${btnStyle}`}
                  >
                    <span className="font-story-num font-bold shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="flex-1">{opt}</span>
                    {hasAnswered && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    )}
                    {hasAnswered && isChosen && !isCorrect && (
                      <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#F5F2EB] text-xs sm:text-sm text-[#332E2A] leading-relaxed mb-3">
                {selectedOption === shuffledQuiz.correctIndex ? (
                  <span>{activeQuestion.explanation}</span>
                ) : (
                  <span>
                    再想一想喔！提示：{activeQuestion.explanation}
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => onDismissQuestion(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{isLastBeat ? '從頭再看一次' : '繼續下一幕'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
