import React from 'react';
import { RabbitState } from '../../data/lessonScript';

interface WhiteRabbitCharacterProps {
  x: number;
  y: number;
  rabbitState: RabbitState;
  isSpeaking: boolean;
  isPlaying: boolean;
  fanState: 'hidden' | 'rabbit' | 'floor' | 'alice';
  scale?: number;
  onInteract: () => void;
}

export const WhiteRabbitCharacter: React.FC<WhiteRabbitCharacterProps> = ({
  x,
  y,
  rabbitState,
  isSpeaking,
  isPlaying,
  fanState,
  scale = 1,
  onInteract,
}) => {
  if (rabbitState === 'hidden' || rabbitState === 'fled') return null;

  const isStartled = rabbitState === 'startled_drop';
  const isHoldingWatch = rabbitState === 'running_watch';

  return (
    <g
      onClick={(e) => {
        e.stopPropagation();
        onInteract();
      }}
      style={{
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        transition: 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
        cursor: 'pointer',
      }}
      role="button"
      aria-label="兔子先生"
    >
      {/* Ground shadow (only in hall) */}
      {rabbitState !== 'running_watch' && (
        <ellipse cx="0" cy="2" rx="22" ry="5" fill="rgba(18, 14, 24, 0.25)" />
      )}

      <g className={isStartled ? 'anim-head-shake' : 'anim-rabbit-hop'}>
        {/* Fluffy white tail */}
        <circle cx="-18" cy="-24" r="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

        {/* Running legs */}
        <g className="anim-rabbit-leg-a">
          <rect x="-10" y="-22" width="8" height="20" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <ellipse cx="-4" cy="-2" rx="8" ry="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        </g>
        <g className="anim-rabbit-leg-b">
          <rect x="4" y="-22" width="8" height="20" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <ellipse cx="10" cy="-2" rx="8" ry="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        </g>

        {/* Body & Goose-Yellow Vest (鵝黃色背心) */}
        <ellipse cx="0" cy="-36" rx="17" ry="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
        <path
          d="M -14 -50 Q 0 -46 14 -50 L 16 -22 Q 0 -18 -16 -22 Z"
          fill="#FDE047"
          stroke="#CA8A04"
          strokeWidth="1.5"
        />
        {/* Vest buttons */}
        <circle cx="0" cy="-38" r="1.8" fill="#B45309" />
        <circle cx="0" cy="-30" r="1.8" fill="#B45309" />

        {/* Red Bow Tie */}
        <path d="M 0 -51 L -8 -55 L -8 -47 Z" fill="#DC2626" />
        <path d="M 0 -51 L 8 -55 L 8 -47 Z" fill="#DC2626" />
        <circle cx="0" cy="-51" r="2.3" fill="#991B1B" />

        {/* Head */}
        <circle cx="2" cy="-68" r="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />

        {/* Long Rabbit Ears */}
        <g className="anim-rabbit-ear">
          <ellipse cx="-5" cy="-94" rx="5.5" ry="18" transform="rotate(-12 -5 -80)" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <ellipse cx="-5" cy="-94" rx="2.6" ry="12" transform="rotate(-12 -5 -80)" fill="#FBCFE8" />
        </g>
        <g className="anim-rabbit-ear">
          <ellipse cx="9" cy="-95" rx="5.5" ry="18" transform="rotate(14 9 -80)" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <ellipse cx="9" cy="-95" rx="2.6" ry="12" transform="rotate(14 9 -80)" fill="#FBCFE8" />
        </g>

        {/* Spectacles & Eyes */}
        <g className="anim-blink">
          <circle cx="-3" cy="-70" r="4.2" fill="none" stroke="#B45309" strokeWidth="1.3" />
          <circle cx="9" cy="-70" r="4.2" fill="none" stroke="#B45309" strokeWidth="1.3" />
          <line x1="1.2" y1="-70" x2="4.8" y2="-70" stroke="#B45309" strokeWidth="1.2" />
          <circle cx="-2.5" cy="-70" r="1.8" fill="#1E1B18" />
          <circle cx="9.5" cy="-70" r="1.8" fill="#1E1B18" />
        </g>

        {/* Pink nose & whiskers */}
        <ellipse cx="5" cy="-63" rx="2.8" ry="2" fill="#F472B6" />
        <line x1="-10" y1="-63" x2="-2" y2="-62" stroke="#94A3B8" strokeWidth="0.9" />
        <line x1="12" y1="-62" x2="20" y2="-63" stroke="#94A3B8" strokeWidth="0.9" />

        {/* Mouth */}
        {isSpeaking && isPlaying ? (
          <ellipse cx="5" cy="-57" rx="3.2" ry="3" fill="#DC2626" className="anim-talk" />
        ) : isStartled ? (
          <ellipse cx="5" cy="-57" rx="3.5" ry="3.5" fill="#DC2626" />
        ) : (
          <path d="M 2 -58 Q 5 -56 8 -58" fill="none" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" />
        )}

        {/* Right Arm + Pocket Watch OR Fan */}
        <g className="anim-arm-wave-r">
          <path d="M 12 -44 Q 24 -40 28 -48" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          {/* Pocket Watch in Scene 1 */}
          {isHoldingWatch && (
            <g transform="translate(30, -52)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#D97706" strokeWidth="1.4" />
              <circle cx="0" cy="14" r="8" fill="#FDE047" stroke="#B45309" strokeWidth="1.6" />
              <circle cx="0" cy="14" r="5.5" fill="#FFFBEB" />
              <line x1="0" y1="14" x2="0" y2="10" stroke="#1E1B18" strokeWidth="1.2" />
              <line x1="0" y1="14" x2="3.5" y2="14" stroke="#DC2626" strokeWidth="1.2" />
            </g>
          )}
          {/* Fan in Scene 23-25 */}
          {fanState === 'rabbit' && (
            <g transform="translate(28, -50) rotate(12)">
              <path
                d="M 0 0 L -12 -16 A 18 18 0 0 1 12 -16 Z"
                fill="#FEF08A"
                stroke="#D97706"
                strokeWidth="1.3"
              />
            </g>
          )}
        </g>

        {/* Startled exclamation sparks */}
        {isStartled && (
          <g transform="translate(22, -96)">
            <line x1="0" y1="0" x2="6" y2="-12" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="10" y1="4" x2="18" y2="-4" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
};
