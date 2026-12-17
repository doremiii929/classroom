import React from 'react';
import { TableState } from '../../data/lessonScript';

interface ThreeLeggedTableCharacterProps {
  x: number;
  y: number;
  tableState: TableState;
  isSpeaking: boolean;
  isPlaying: boolean;
  keyLocation: 'hidden' | 'table' | 'alice';
  juiceState: 'hidden' | 'on_table' | 'alice_holding' | 'empty';
  cakeState: 'hidden' | 'in_box' | 'alice_holding' | 'eaten';
  onInteractTable: () => void;
  onInteractKey: () => void;
  onInteractJuice: () => void;
  onInteractCake: () => void;
}

export const ThreeLeggedTableCharacter: React.FC<ThreeLeggedTableCharacterProps> = ({
  x,
  y,
  tableState,
  isSpeaking,
  isPlaying,
  keyLocation,
  juiceState,
  cakeState,
  onInteractTable,
  onInteractKey,
  onInteractJuice,
  onInteractCake,
}) => {
  if (tableState === 'hidden') return null;

  const isPanicked = tableState === 'panicked';
  const isGentle = tableState === 'gentle';

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Ground shadow */}
      <ellipse cx="0" cy="4" rx="68" ry="11" fill="rgba(18, 14, 24, 0.25)" />

      {/* Table Body */}
      <g
        onClick={(e) => {
          e.stopPropagation();
          onInteractTable();
        }}
        className={isPanicked ? 'anim-table-panic' : isSpeaking && isPlaying ? 'anim-table-bounce' : ''}
        style={{ cursor: 'pointer' }}
        role="button"
        aria-label="三腳桌"
      >
        {/* Back center leg */}
        <path
          d="M -6 -110 Q -2 -60 0 0 L 8 0 Q 6 -60 6 -110 Z"
          fill="#5C3418"
          stroke="#3B200E"
          strokeWidth="1.5"
        />

        {/* Left curved cabriole leg */}
        <path
          d="M -46 -112 Q -62 -64 -54 -22 Q -52 -6 -58 2 L -46 2 Q -40 -10 -42 -26 Q -46 -64 -32 -112 Z"
          fill="#7C4722"
          stroke="#45250F"
          strokeWidth="1.8"
        />

        {/* Right curved cabriole leg */}
        <path
          d="M 46 -112 Q 62 -64 54 -22 Q 52 -6 58 2 L 46 2 Q 40 -10 42 -26 Q 46 -64 32 -112 Z"
          fill="#7C4722"
          stroke="#45250F"
          strokeWidth="1.8"
        />

        {/* Curved Front Apron (Face of the Three-Legged Table) */}
        <path
          d="M -56 -124 L 56 -124 L 50 -92 Q 0 -84 -50 -92 Z"
          fill="#925429"
          stroke="#45250F"
          strokeWidth="2"
        />

        {/* Tabletop Glass/Polished Wood Oval */}
        <ellipse
          cx="0"
          cy="-124"
          rx="68"
          ry="13"
          fill="#B46E3C"
          stroke="#45250F"
          strokeWidth="2.2"
        />
        <ellipse cx="0" cy="-126" rx="58" ry="8" fill="#D99B66" opacity="0.5" />

        {/* Friendly Face on Table Apron */}
        {/* Eyebrows */}
        <path
          d={
            isPanicked
              ? 'M -24 -116 L -10 -113 M 10 -113 L 24 -116'
              : isGentle
                ? 'M -24 -115 Q -17 -119 -10 -115 M 10 -115 Q 17 -119 24 -115'
                : 'M -24 -114 L -10 -114 M 10 -114 L 24 -114'
          }
          fill="none"
          stroke="#FFFBEB"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <g className="anim-blink">
          <circle cx="-17" cy="-108" r={isPanicked ? 4.5 : 3.5} fill="#FFFBEB" />
          <circle cx="-17" cy="-108" r="1.8" fill="#292524" />
          <circle cx="17" cy="-108" r={isPanicked ? 4.5 : 3.5} fill="#FFFBEB" />
          <circle cx="17" cy="-108" r="1.8" fill="#292524" />
        </g>

        {/* Mouth */}
        {isSpeaking && isPlaying ? (
          <ellipse cx="0" cy="-98" rx="5" ry="4" fill="#292524" className="anim-talk" />
        ) : isPanicked ? (
          <ellipse cx="0" cy="-98" rx="4.5" ry="4.5" fill="#292524" />
        ) : (
          <path d="M -7 -99 Q 0 -94 7 -99" fill="none" stroke="#FFFBEB" strokeWidth="2.2" strokeLinecap="round" />
        )}
      </g>

      {/* Prop 1: Gold Key on Tabletop */}
      {keyLocation === 'table' && (
        <g
          transform="translate(-26, -132)"
          onClick={(e) => {
            e.stopPropagation();
            onInteractKey();
          }}
          style={{ cursor: 'pointer' }}
          role="button"
          aria-label="金鑰匙"
        >
          <g className="anim-float-slow">
            <circle cx="0" cy="0" r="7" fill="none" stroke="#FACC15" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="7" fill="none" stroke="#A16207" strokeWidth="0.8" />
            <line x1="7" y1="0" x2="27" y2="0" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
            <line x1="19" y1="0" x2="19" y2="7" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="25" y1="0" x2="25" y2="5.5" stroke="#FACC15" strokeWidth="3.5" />
            {/* Sparkle */}
            <path d="M -10 -10 L -8 -14 L -6 -10 L -2 -8 L -6 -6 L -8 -2 L -10 -6 L -14 -8 Z" fill="#FEF08A" className="anim-sparkle" />
          </g>
        </g>
      )}

      {/* Prop 2: Juice Bottle on Tabletop */}
      {juiceState === 'on_table' && (
        <g
          transform="translate(26, -134)"
          onClick={(e) => {
            e.stopPropagation();
            onInteractJuice();
          }}
          style={{ cursor: 'pointer' }}
          role="button"
          aria-label="果汁瓶"
        >
          {/* Bottle body */}
          <rect x="-10" y="-22" width="20" height="26" rx="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
          {/* Berry/Ruby juice inside */}
          <rect x="-8" y="-12" width="16" height="14" rx="3" fill="#F43F5E" opacity="0.85" />
          {/* Bottle neck & cork */}
          <rect x="-4.5" y="-28" width="9" height="7" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.3" />
          <rect x="-3.5" y="-33" width="7" height="6" rx="1" fill="#D97706" />
          {/* Label tag */}
          <rect x="6" y="-18" width="18" height="11" rx="2" fill="#FFFDF7" stroke="#78350F" strokeWidth="1" />
          <text x="15" y="-10.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#92400E">喝我</text>
        </g>
      )}

      {/* Empty juice bottle after Alice drinks it */}
      {juiceState === 'empty' && (
        <g transform="translate(26, -131)" opacity="0.65">
          <rect x="-8" y="-16" width="16" height="20" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.2" />
          <rect x="-3.5" y="-21" width="7" height="5" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.1" />
        </g>
      )}

      {/* Prop 3: Cake Box beside Table */}
      {cakeState === 'in_box' && (
        <g
          transform="translate(70, -8)"
          onClick={(e) => {
            e.stopPropagation();
            onInteractCake();
          }}
          style={{ cursor: 'pointer' }}
          role="button"
          aria-label="吃我蛋糕"
        >
          {/* Open small box */}
          <rect x="-18" y="-10" width="36" height="16" rx="2" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />
          <path d="M -18 -10 L -24 -22 L 12 -22 L 18 -10 Z" fill="#FCD34D" stroke="#92400E" strokeWidth="1.4" />
          {/* Cake inside */}
          <rect x="-10" y="-16" width="20" height="11" rx="2" fill="#FEF9C3" stroke="#B45309" strokeWidth="1.2" />
          <path d="M -10 -12 Q -5 -8 0 -12 Q 5 -8 10 -12 L 10 -17 L -10 -17 Z" fill="#FB7185" />
          {/* "吃我" note */}
          <line x1="0" y1="-17" x2="0" y2="-29" stroke="#78350F" strokeWidth="1.2" />
          <rect x="0" y="-33" width="20" height="11" rx="1.5" fill="#FFFFFF" stroke="#92400E" strokeWidth="1" />
          <text x="10" y="-25" textAnchor="middle" fontSize="7" fontWeight="700" fill="#B91C1C">吃我</text>
          <circle cx="0" cy="-20" r="18" fill="none" stroke="#FBBF24" strokeWidth="1.2" opacity="0.6" className="anim-sparkle" />
        </g>
      )}
    </g>
  );
};
