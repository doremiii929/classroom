import React from 'react';
import { DoorState } from '../../data/lessonScript';

interface LittleDoorCharacterProps {
  x: number;
  y: number;
  doorState: DoorState;
  isSpeaking: boolean;
  isPlaying: boolean;
  onInteract: () => void;
}

export const LittleDoorCharacter: React.FC<LittleDoorCharacterProps> = ({
  x,
  y,
  doorState,
  isSpeaking,
  isPlaying,
  onInteract,
}) => {
  const isPain = doorState === 'pain';
  const isAjar = doorState === 'unlocked_ajar';
  const isLocking = doorState === 'locking_smug';
  const isAmazed = doorState === 'amazed';

  return (
    <g
      onClick={(e) => {
        e.stopPropagation();
        onInteract();
      }}
      transform={`translate(${x}, ${y})`}
      style={{ cursor: 'pointer' }}
      role="button"
      aria-label="小門"
    >
      {/* Ground threshold mat in front of the knee-high miniature door */}
      <ellipse cx="0" cy="3" rx="44" ry="7" fill="rgba(18, 14, 24, 0.3)" />

      {/* Miniature Stone Arch Frame (~72px total height — right at normal Alice's knee!) */}
      <path
        d="M -34 2 L -34 -42 A 34 34 0 0 1 34 -42 L 34 2 Z"
        fill="#57534E"
        stroke="#292524"
        strokeWidth="2"
      />
      <path
        d="M -27 2 L -27 -39 A 27 27 0 0 1 27 -39 L 27 2 Z"
        fill="#1C1917"
      />

      {/* Sunlit Garden revealed behind door when unlocked/ajar */}
      {isAjar && (
        <g>
          <clipPath id="doorOpeningClip">
            <path d="M -26 0 L -26 -38 A 26 26 0 0 1 26 -38 L 26 0 Z" />
          </clipPath>
          <g clipPath="url(#doorOpeningClip)">
            <rect x="-28" y="-70" width="56" height="72" fill="#BAE6FD" />
            <path d="M -28 -20 Q 0 -36 28 -20 L 28 2 L -28 2 Z" fill="#4ADE80" />
            <path d="M -28 -9 Q -6 -18 28 -9 L 28 2 L -28 2 Z" fill="#16A34A" />
            <circle cx="-9" cy="-8" r="2.8" fill="#F43F5E" />
            <circle cx="7" cy="-12" r="2.5" fill="#FACC15" />
            <circle cx="15" cy="-6" r="2.8" fill="#EC4899" />
            <polygon
              points="-26,0 26,0 56,16 -56,16"
              fill="#FEF08A"
              opacity="0.38"
            />
          </g>
        </g>
      )}

      {/* Door Leaf (~64px tall, knee-height!) */}
      <g className={isPain ? 'anim-door-tremble' : ''}>
        <g
          style={{
            transform: isAjar ? 'scaleX(0.36)' : 'scaleX(1)',
            transformOrigin: '26px 0px',
            transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Wooden door body */}
          <path
            d="M -26 0 L -26 -38 A 26 26 0 0 1 26 -38 L 26 0 Z"
            fill="#92400E"
            stroke="#451A03"
            strokeWidth="2"
          />
          {/* Inner wood molding */}
          <path
            d="M -21 -4 L -21 -36 A 21 21 0 0 1 21 -36 L 21 -4 Z"
            fill="#B45309"
            stroke="#78350F"
            strokeWidth="1.4"
          />
          {/* Brass Hinges */}
          <rect x="22" y="-42" width="6" height="9" rx="1.5" fill="#FBBF24" stroke="#92400E" strokeWidth="0.9" />
          <rect x="22" y="-16" width="6" height="9" rx="1.5" fill="#FBBF24" stroke="#92400E" strokeWidth="0.9" />

          {/* Bold Expressive Face proportioned cleanly for the miniature door */}
          {/* Eyebrows */}
          <path
            d={
              isPain
                ? 'M -17 -48 L -6 -43 M 6 -43 L 17 -48'
                : isLocking
                  ? 'M -17 -50 Q -11 -54 -5 -47 M 5 -47 Q 11 -54 17 -50'
                  : isAmazed
                    ? 'M -17 -52 Q -11 -56 -5 -52 M 5 -52 Q 11 -56 17 -52'
                    : 'M -17 -48 Q -11 -51 -5 -48 M 5 -48 Q 11 -51 17 -48'
            }
            fill="none"
            stroke="#FEF3C7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Eyes */}
          {isPain ? (
            <g>
              <path d="M -16 -41 L -9 -37 L -16 -33" fill="none" stroke="#FFFBEB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 16 -41 L 9 -37 L 16 -33" fill="none" stroke="#FFFBEB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ) : (
            <g className="anim-blink">
              <ellipse cx="-11" cy="-38" rx={isAmazed ? 5.2 : 4.2} ry={isAmazed ? 6 : 4.8} fill="#FFFBEB" />
              <circle cx="-10.5" cy="-38" r="2.2" fill="#1C1917" />
              <ellipse cx="11" cy="-38" rx={isAmazed ? 5.2 : 4.2} ry={isAmazed ? 6 : 4.8} fill="#FFFBEB" />
              <circle cx="10.5" cy="-38" r="2.2" fill="#1C1917" />
            </g>
          )}

          {/* Golden Doorknob Nose */}
          <g transform="translate(0, -26)">
            <circle cx="0" cy="0" r="8.5" fill="#D97706" stroke="#78350F" strokeWidth="1.2" />
            <g className={isPain ? 'anim-knob-twist' : ''}>
              <circle
                cx="0"
                cy="0"
                r="6.2"
                fill={isPain ? '#F87171' : '#FACC15'}
                stroke="#92400E"
                strokeWidth="1.2"
              />
              <ellipse cx="-2" cy="-2" rx="2" ry="1.3" fill="#FEF9C3" opacity="0.88" />
            </g>
          </g>

          {/* Keyhole Mouth */}
          <g transform="translate(0, -11)">
            <path
              d="M -6 -6 A 6 6 0 1 1 6 -6 L 4 8 L -4 8 Z"
              fill="#F59E0B"
              stroke="#78350F"
              strokeWidth="1.1"
            />
            {isSpeaking && isPlaying ? (
              <ellipse cx="0" cy="-3" rx="3.8" ry="4.5" fill="#1C1917" className="anim-talk" />
            ) : isPain || isAmazed ? (
              <ellipse cx="0" cy="-3" rx="3.5" ry="4.2" fill="#1C1917" />
            ) : (
              <path d="M -2.2 -5 A 2.4 2.4 0 1 1 2.2 -5 L 1.5 3 L -1.5 3 Z" fill="#1C1917" />
            )}
          </g>

          {/* Heavy Lock Latch when locked / locking */}
          {(doorState === 'locked' || isLocking) && (
            <g transform="translate(-22, -24)">
              <rect x="-4" y="0" width="11" height="10" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
              <path d="M -1.5 0 V -4 A 3 3 0 0 1 4.5 -4 V 0" fill="none" stroke="#94A3B8" strokeWidth="2.2" />
              {isLocking && (
                <circle cx="1.5" cy="5" r="9" fill="none" stroke="#FBBF24" strokeWidth="1.8" className="anim-sparkle" />
              )}
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
