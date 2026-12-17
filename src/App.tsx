import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { LESSON_META, SCRIPT_BEATS, SceneQuestion } from './data/lessonScript';
import { StageCanvas } from './components/stage/StageCanvas';
import { PlaybackControls } from './components/PlaybackControls';
import { ScriptPanel } from './components/ScriptPanel';

export function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showStageDirection, setShowStageDirection] = useState(true);
  const [questionsEnabled, setQuestionsEnabled] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isScriptOpen, setIsScriptOpen] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState<SceneQuestion | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const currentBeat = SCRIPT_BEATS[currentIndex];
  const totalBeats = SCRIPT_BEATS.length;

  const stopAudioAndTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
    }
  }, []);

  // Preload next line's WAV audio for instant transitions
  useEffect(() => {
    const nextBeat = SCRIPT_BEATS[currentIndex + 1];
    if (nextBeat) {
      const preload = new Audio(nextBeat.audioUrl);
      preload.preload = 'auto';
    }
  }, [currentIndex]);

  const finishBeat = useCallback(
    (indexAtFinish: number) => {
      const finishedBeat = SCRIPT_BEATS[indexAtFinish];
      if (questionsEnabled && finishedBeat.sceneQuestion) {
        setIsPlaying(false);
        setAudioProgress(1);
        setActiveQuestion({ ...finishedBeat.sceneQuestion });
        return;
      }

      if (indexAtFinish < totalBeats - 1) {
        setAudioProgress(0);
        setCurrentIndex(indexAtFinish + 1);
      } else {
        setIsPlaying(false);
        setAudioProgress(1);
      }
    },
    [questionsEnabled, totalBeats]
  );

  // Sync playback & karaoke read-along progress with pre-generated natural WAV audio
  useEffect(() => {
    stopAudioAndTimers();

    if (!isPlaying || activeQuestion) {
      return;
    }

    const beat = SCRIPT_BEATS[currentIndex];
    const fallbackDuration = Math.round(beat.durationMs / playbackRate);

    if (voiceEnabled) {
      const audio = audioRef.current ?? new Audio();
      audioRef.current = audio;
      audio.src = beat.audioUrl;
      audio.playbackRate = playbackRate;
      if ('preservesPitch' in audio) {
        (audio as HTMLAudioElement & { preservesPitch: boolean }).preservesPitch = true;
      }

      let finished = false;

      const tickProgress = () => {
        if (!isPlayingRef.current || finished) return;
        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          setAudioProgress(Math.min(audio.currentTime / audio.duration, 1));
        }
        rafRef.current = requestAnimationFrame(tickProgress);
      };

      audio.onended = () => {
        if (finished) return;
        finished = true;
        setAudioProgress(1);
        timerRef.current = window.setTimeout(() => {
          finishBeat(currentIndex);
        }, 320);
      };

      audio.onerror = () => {
        if (finished) return;
        // Fallback timed read-along if audio file fails to decode
        const start = performance.now();
        const tickFallback = (now: number) => {
          if (!isPlayingRef.current || finished) return;
          const p = Math.min((now - start) / fallbackDuration, 1);
          setAudioProgress(p);
          if (p < 1) {
            rafRef.current = requestAnimationFrame(tickFallback);
          } else {
            finished = true;
            finishBeat(currentIndex);
          }
        };
        rafRef.current = requestAnimationFrame(tickFallback);
      };

      setAudioProgress(0);
      audio
        .play()
        .then(() => {
          if (!finished && isPlayingRef.current) {
            rafRef.current = requestAnimationFrame(tickProgress);
          }
        })
        .catch(() => {
          // If browser blocks autoplay without user gesture, pause cleanly so user can tap Play
          setIsPlaying(false);
        });
    } else {
      // Silent read-along mode: smooth character progress over beat duration
      const start = performance.now();
      let finished = false;
      setAudioProgress(0);

      const tickSilent = (now: number) => {
        if (!isPlayingRef.current || finished) return;
        const p = Math.min((now - start) / fallbackDuration, 1);
        setAudioProgress(p);
        if (p < 1) {
          rafRef.current = requestAnimationFrame(tickSilent);
        } else {
          finished = true;
          timerRef.current = window.setTimeout(() => {
            finishBeat(currentIndex);
          }, 260);
        }
      };

      rafRef.current = requestAnimationFrame(tickSilent);
    }

    return () => {
      stopAudioAndTimers();
    };
  }, [
    isPlaying,
    currentIndex,
    voiceEnabled,
    playbackRate,
    activeQuestion,
    finishBeat,
    stopAudioAndTimers,
  ]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        if (activeQuestion) return;
        setIsPlaying((prev) => !prev);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setActiveQuestion(null);
        setAudioProgress(0);
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setActiveQuestion(null);
        setAudioProgress(0);
        setCurrentIndex((prev) => Math.min(totalBeats - 1, prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalBeats, activeQuestion]);

  const handleTogglePlay = () => {
    if (activeQuestion) {
      setActiveQuestion(null);
    }
    if (!isPlaying && currentIndex === totalBeats - 1 && audioProgress >= 0.99) {
      setCurrentIndex(0);
      setAudioProgress(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handlePrev = () => {
    setActiveQuestion(null);
    setAudioProgress(0);
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveQuestion(null);
    setAudioProgress(0);
    setCurrentIndex((prev) => Math.min(totalBeats - 1, prev + 1));
  };

  const handleRestart = () => {
    setActiveQuestion(null);
    setAudioProgress(0);
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const handleSelectIndex = (index: number) => {
    setActiveQuestion(null);
    setAudioProgress(0);
    setCurrentIndex(index);
  };

  const handleDismissQuestion = (advanceNext: boolean) => {
    setActiveQuestion(null);
    setAudioProgress(0);
    if (advanceNext) {
      if (currentIndex < totalBeats - 1) {
        setCurrentIndex((prev) => prev + 1);
        setIsPlaying(true);
      } else {
        setCurrentIndex(0);
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#1E1B18]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-[#E2DCD0] bg-[#FAF8F4]">
        <div className="max-w-[1360px] mx-auto px-3.5 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="font-story-serif text-base sm:text-xl font-bold tracking-tight text-[#1E1B18] whitespace-nowrap shrink-0"
          >
            {LESSON_META.title}
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#575049]">
            <button
              type="button"
              onClick={() => handleSelectIndex(0)}
              className="hover:text-[#1E1B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              掉進兔子洞
            </button>
            <button
              type="button"
              onClick={() => handleSelectIndex(1)}
              className="hover:text-[#1E1B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              會說話的小門
            </button>
            <button
              type="button"
              onClick={() => handleSelectIndex(11)}
              className="hover:text-[#1E1B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              縮小與長高
            </button>
            <button
              type="button"
              onClick={() => handleSelectIndex(22)}
              className="hover:text-[#1E1B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              兔子先生出現
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsScriptOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-semibold text-white bg-[#1E1B18] hover:bg-[#332E2A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isScriptOpen ? '收合課文' : '課文劇本'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Workspace (Phone / Tablet / Desktop) */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs sm:text-sm text-[#6B635B]">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <span className="font-medium text-[#1E1B18]">{LESSON_META.grade}</span>
            <span aria-hidden="true">·</span>
            <span>地點：{LESSON_META.location}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">五位角色專屬自然配音</span>
          </div>
          <div className="hidden lg:block text-xs text-[#78716C]">
            快捷鍵：空白鍵播放／暫停 · 左右方向鍵切換上下句
          </div>
        </div>

        {/* Centered 4:3 Theater by default; smoothly splits into 2 columns only when user expands ScriptPanel */}
        <div
          className={
            isScriptOpen
              ? 'grid grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)] gap-4 sm:gap-6 items-start'
              : 'max-w-[900px] mx-auto space-y-3.5 sm:space-y-4'
          }
        >
          <section className="space-y-3 sm:space-y-4" aria-label="互動動畫舞台">
            <StageCanvas
              beat={currentBeat}
              isPlaying={isPlaying}
              audioProgress={audioProgress}
              showStageDirection={showStageDirection}
              activeQuestion={activeQuestion}
              isLastBeat={currentIndex === totalBeats - 1}
              onDismissQuestion={handleDismissQuestion}
              onOpenQuestion={
                currentBeat.sceneQuestion
                  ? () => {
                      setIsPlaying(false);
                      setActiveQuestion(
                        currentBeat.sceneQuestion ? { ...currentBeat.sceneQuestion } : null
                      );
                    }
                  : undefined
              }
            />

            <PlaybackControls
              currentIndex={currentIndex}
              totalBeats={totalBeats}
              isPlaying={isPlaying}
              voiceEnabled={voiceEnabled}
              showStageDirection={showStageDirection}
              questionsEnabled={questionsEnabled}
              isScriptOpen={isScriptOpen}
              playbackRate={playbackRate}
              onTogglePlay={handleTogglePlay}
              onPrev={handlePrev}
              onNext={handleNext}
              onRestart={handleRestart}
              onSelectIndex={handleSelectIndex}
              onToggleVoice={() => setVoiceEnabled((prev) => !prev)}
              onToggleStageDirection={() => setShowStageDirection((prev) => !prev)}
              onToggleQuestions={() => setQuestionsEnabled((prev) => !prev)}
              onToggleScript={() => setIsScriptOpen((prev) => !prev)}
              onChangeRate={setPlaybackRate}
            />
          </section>

          {isScriptOpen && (
            <ScriptPanel
              currentIndex={currentIndex}
              onSelectIndex={handleSelectIndex}
              onClose={() => setIsScriptOpen(false)}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
