import React from 'react';
import { AliceHeight, AlicePose } from '../../data/lessonScript';

interface AliceCharacterProps {
  x: number;
  y: number;
  heightState: AliceHeight;
  pose: AlicePose;
  isSpeaking: boolean;
  isPlaying: boolean;
  juiceState: 'hidden' | 'on_table' | 'alice_holding' | 'empty';
  cakeState: 'hidden' | 'in_box' | 'alice_holding' | 'eaten';
  keyLocation: 'hidden' | 'table' | 'alice';
  fanState: 'hidden' | 'rabbit' | 'floor' | 'alice';
  onInteract: () => void;
}

export const AliceCharacter: React.FC<AliceCharacterProps> = ({
  x,
  y,
  heightState,
  pose,
  isSpeaking,
  isPlaying,
  juiceState,
  cakeState,
  keyLocation,
  fanState,
  onInteract,
}) => {
  const scale =
    heightState === 'tiny_25cm'
      ? 0.3
      : heightState === 'giant_275cm'
        ? 1.72
        : 1;

  const isFalling = pose === 'falling';
  const isCrying = pose === 'cry';
  const isAmazed = pose === 'amazed';
  const isGrowPanic = pose === 'grow_panic';
  const isLooking = pose === 'look_around';
  const isTurningKnob = pose === 'turn_knob';
  const isUnlocking = pose === 'unlock_door';
  const isCrouching = isTurningKnob || isUnlocking;
  const isInspectingJuice = pose === 'inspect_juice';
  const isDrinking = pose === 'drink_juice';
  const isCheckingPockets = pose === 'check_pockets';
  const isSeeingCake = pose === 'see_cake';
  const isDetermined = pose === 'determined';
  const isCalling = pose === 'call_rabbit';
  const isFanning = pose === 'fan_shrink';
  const isHappy = pose === 'happy_journey';

  // Full-body posture kinematics (anchored at ground y = 0)
  let hipY = 0;
  let torsoRotate = 0;

  if (isCrouching) {
    hipY = 34; // Squatting down to knee-high Little Door
    torsoRotate = 26;
  } else if (isCrying) {
    hipY = 44; // Kneeling/sitting down on the floor
    torsoRotate = 14;
  } else if (isSeeingCake) {
    hipY = 20; // Bending down to inspect the floor cake box
    torsoRotate = 22;
  } else if (isCalling) {
    hipY = 10;
    torsoRotate = 24; // Giant Alice bending down toward tiny Rabbit
  } else if (isGrowPanic) {
    hipY = 8;
    torsoRotate = -8; // Ducking under ceiling in panic
  } else if (isDrinking) {
    torsoRotate = -16; // Tilting back to drink juice
  } else if (isInspectingJuice) {
    torsoRotate = -8;
  } else if (isAmazed) {
    torsoRotate = -7;
  }

  // Outer motion wrapper class
  const bodyMotionClass = isFalling
    ? 'anim-fall'
    : isHappy
      ? 'anim-skip'
      : isCrying
        ? 'anim-cry-sob'
        : isCrouching
          ? 'anim-crouch-bob'
          : isLooking
            ? 'anim-pace-side'
            : isCheckingPockets
              ? 'anim-jump-reach'
              : isDrinking
                ? 'anim-drink-tilt'
                : isDetermined
                  ? 'anim-determined-pump'
                  : 'anim-breathe';

  return (
    <g
      onClick={(e) => {
        e.stopPropagation();
        onInteract();
      }}
      style={{
        transform: `translate(${x}px, ${y}px)`,
        transition: 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
        cursor: 'pointer',
      }}
      role="button"
      aria-label="愛麗絲"
    >
      {/* Ground shadow */}
      {!isFalling && (
        <ellipse
          cx={0}
          cy={2}
          rx={
            heightState === 'tiny_25cm'
              ? 15
              : heightState === 'giant_275cm'
                ? 58
                : isCrouching || isCrying
                  ? 42
                  : 34
          }
          ry={heightState === 'tiny_25cm' ? 4 : heightState === 'giant_275cm' ? 11 : 7}
          fill="rgba(18, 14, 24, 0.28)"
          style={{ transition: 'all 0.85s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      )}

      {/* Main scalable wrapper anchored at feet (0, 0) */}
      <g
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '0px 0px',
          transition: 'transform 1.0s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <g className={bodyMotionClass}>
          {/* ================= LEGS (Articulated for Standing / Crouching / Kneeling / Striding) ================= */}
          {isCrying ? (
            /* Kneeling / sitting legs tucked on the floor */
            <g>
              <path
                d="M -14 -4 L -32 -6 Q -38 -10 -30 -16 L -8 -16 Z"
                fill="#FDE4D0"
                stroke="#E0B495"
                strokeWidth="1.2"
              />
              <path
                d="M -36 -8 C -42 -2 -36 2 -24 2 L -24 -8 Z"
                fill="#221E24"
              />
              <path
                d="M 8 -4 L -12 -4 Q -18 -10 -10 -16 L 14 -16 Z"
                fill="#FDE4D0"
                stroke="#E0B495"
                strokeWidth="1.2"
              />
              <path
                d="M -16 -6 C -22 0 -16 3 -4 3 L -4 -6 Z"
                fill="#221E24"
              />
            </g>
          ) : isCrouching || isSeeingCake ? (
            /* Bent-knee crouching legs grounded at shoes */
            <g>
              {/* Back/Left bent leg */}
              <path
                d={`M -12 ${hipY - 48} L -26 ${hipY - 26} L -14 -6`}
                fill="none"
                stroke="#FDE4D0"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M -20 -8 C -23 -1 -16 2 -6 2 L -6 -8 Z" fill="#221E24" />
              {/* Front/Right bent leg */}
              <path
                d={`M 10 ${hipY - 48} L 22 ${hipY - 26} L 10 -6`}
                fill="none"
                stroke="#FDE4D0"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M 4 -8 L 4 2 C 15 2 22 -1 20 -8 Z" fill="#221E24" />
            </g>
          ) : (
            /* Standing / Striding Legs */
            <g>
              <g className={isHappy ? 'anim-stride-a' : ''}>
                <rect x="-15" y={hipY - 52} width="10" height="40" rx="5" fill="#FDE4D0" />
                <rect x="-15" y={hipY - 22} width="10" height="14" rx="3" fill="#FFFDF9" />
                <path
                  d={`M -18 ${hipY - 8} C -20 ${hipY - 1} -14 ${hipY + 2} -4 ${hipY + 2} L -3 ${hipY - 8} Z`}
                  fill="#221E24"
                />
              </g>
              <g className={isHappy ? 'anim-stride-b' : ''}>
                <rect x="5" y={hipY - 52} width="10" height="40" rx="5" fill="#FDE4D0" />
                <rect x="5" y={hipY - 22} width="10" height="14" rx="3" fill="#FFFDF9" />
                <path
                  d={`M 3 ${hipY - 8} L 3 ${hipY + 2} C 14 ${hipY + 2} 21 ${hipY - 1} 19 ${hipY - 8} Z`}
                  fill="#221E24"
                />
              </g>
            </g>
          )}

          {/* ================= UPPER BODY (Pivots at hip (0, hipY - 52)) ================= */}
          <g
            style={{
              transform: `translate(0px, ${hipY}px) rotate(${torsoRotate}deg)`,
              transformOrigin: `0px ${hipY - 52}px`,
              transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Back hair */}
            <path
              d="M -26 -142 C -38 -118 -40 -88 -26 -72 L 26 -72 C 40 -88 38 -118 26 -142 Z"
              fill="#E2AE42"
              stroke="#9A6B19"
              strokeWidth="1.5"
            />

            {/* Left Arm */}
            <g
              className={
                isFalling || isGrowPanic
                  ? 'anim-arm-wave-l'
                  : isHappy
                    ? 'anim-stride-b'
                    : ''
              }
            >
              <path
                d={
                  isCrying
                    ? 'M -22 -106 Q -34 -124 -12 -140'
                    : isAmazed
                      ? 'M -22 -106 Q -36 -122 -20 -136'
                      : isLooking
                        ? 'M -22 -106 Q -38 -134 -14 -156'
                        : isCalling
                          ? 'M -22 -106 Q -36 -120 -14 -134'
                          : isCheckingPockets
                            ? 'M -22 -106 Q -32 -84 -16 -68'
                            : isDetermined
                              ? 'M -22 -106 Q -38 -90 -22 -72'
                              : isCrouching
                                ? 'M -22 -106 Q -34 -88 -26 -70'
                                : isFalling || isGrowPanic
                                  ? 'M -22 -106 Q -46 -128 -50 -146'
                                  : isHappy
                                    ? 'M -22 -106 Q -40 -90 -36 -66'
                                    : 'M -22 -106 Q -34 -82 -28 -64'
                }
                fill="none"
                stroke="#FDE4D0"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <circle cx="-22" cy="-104" r="9" fill="#5BA4E5" stroke="#2D68A8" strokeWidth="1.5" />
              <circle
                cx={
                  isCrying
                    ? -12
                    : isAmazed
                      ? -20
                      : isLooking
                        ? -14
                        : isCalling
                          ? -14
                          : isCheckingPockets
                            ? -16
                            : isDetermined
                              ? -22
                              : isCrouching
                                ? -26
                                : isFalling || isGrowPanic
                                  ? -50
                                  : isHappy
                                    ? -36
                                    : -28
                }
                cy={
                  isCrying
                    ? -140
                    : isAmazed
                      ? -136
                      : isLooking
                        ? -156
                        : isCalling
                          ? -134
                          : isCheckingPockets
                            ? -68
                            : isDetermined
                              ? -72
                              : isCrouching
                                ? -70
                                : isFalling || isGrowPanic
                                  ? -146
                                  : isHappy
                                    ? -66
                                    : -64
                }
                r="5.5"
                fill="#FDE4D0"
              />
            </g>

            {/* Sky-Blue Dress */}
            <path
              d="M -20 -112 L 20 -112 L 38 -42 Q 0 -34 -38 -42 Z"
              fill="#4B97DB"
              stroke="#276099"
              strokeWidth="1.8"
            />
            <path
              d="M -12 -74 L -20 -40 M 12 -74 L 20 -40"
              stroke="#367BBF"
              strokeWidth="1.4"
              opacity="0.6"
            />

            {/* White Pinafore Apron */}
            <path
              d="M -13 -112 L 13 -112 L 26 -46 Q 0 -40 -26 -46 Z"
              fill="#FFFDF8"
              stroke="#D6D0C4"
              strokeWidth="1.4"
            />
            <path
              d="M -15 -112 Q -20 -100 -14 -88 M 15 -112 Q 20 -100 14 -88"
              fill="none"
              stroke="#FFFDF8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M -18 -72 L -6 -72 L -6 -62 Q -12 -59 -18 -62 Z M 6 -72 L 18 -72 L 18 -62 Q 12 -59 6 -62 Z"
              fill="#F4EFE6"
              stroke="#D0C8BA"
              strokeWidth="1.2"
            />

            {/* Right Arm + Held Props */}
            <g
              className={
                isFanning
                  ? 'anim-arm-fan'
                  : isCrouching
                    ? 'anim-arm-reach-r'
                    : isFalling || isGrowPanic
                      ? 'anim-arm-wave-r'
                      : isHappy
                        ? 'anim-stride-a'
                        : ''
              }
            >
              <path
                d={
                  isCrouching
                    ? 'M 22 -106 Q 48 -98 66 -90'
                    : isSeeingCake
                      ? 'M 22 -106 Q 46 -94 56 -80'
                      : isInspectingJuice
                        ? 'M 22 -106 Q 46 -118 36 -138'
                        : isDrinking
                          ? 'M 22 -106 Q 40 -132 16 -136'
                          : isCheckingPockets
                            ? 'M 22 -106 Q 34 -138 24 -162'
                            : isFanning
                              ? 'M 22 -106 Q 46 -118 42 -138'
                              : isCrying
                                ? 'M 22 -106 Q 34 -124 12 -140'
                                : isAmazed
                                  ? 'M 22 -106 Q 36 -122 20 -136'
                                  : isLooking
                                    ? 'M 22 -106 Q 36 -90 22 -72'
                                    : isCalling
                                      ? 'M 22 -106 Q 46 -96 58 -76'
                                      : isDetermined
                                        ? 'M 22 -106 Q 44 -116 36 -138'
                                        : isFalling || isGrowPanic
                                          ? 'M 22 -106 Q 46 -128 50 -146'
                                          : isHappy
                                            ? 'M 22 -106 Q 42 -96 38 -72'
                                            : 'M 22 -106 Q 34 -82 28 -64'
                }
                fill="none"
                stroke="#FDE4D0"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <circle cx="22" cy="-104" r="9" fill="#5BA4E5" stroke="#2D68A8" strokeWidth="1.5" />

              {/* Prop in hand: Gold Key */}
              {keyLocation === 'alice' && (
                <g transform="translate(66, -90) rotate(8)">
                  <circle cx="0" cy="0" r="6" fill="none" stroke="#EAB308" strokeWidth="3" />
                  <line x1="6" y1="0" x2="22" y2="0" stroke="#EAB308" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="16" y1="0" x2="16" y2="6" stroke="#EAB308" strokeWidth="3" />
                  <line x1="21" y1="0" x2="21" y2="5" stroke="#EAB308" strokeWidth="3" />
                </g>
              )}

              {/* Prop in hand: Juice Bottle */}
              {juiceState === 'alice_holding' && (
                <g transform="translate(36, -146) rotate(-14)">
                  <rect x="-7" y="-8" width="14" height="22" rx="4" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
                  <rect x="-6" y="-2" width="12" height="15" rx="3" fill="#F43F5E" opacity="0.85" />
                  <rect x="-3.5" y="-13" width="7" height="6" rx="1" fill="#D97706" />
                  <rect x="4" y="-3" width="12" height="8" rx="1" fill="#FFFDF7" stroke="#92400E" strokeWidth="0.8" />
                  <text x="10" y="3" textAnchor="middle" fontSize="5" fill="#78350F">喝我</text>
                </g>
              )}

              {/* Prop in hand: Cake */}
              {cakeState === 'alice_holding' && (
                <g transform="translate(36, -142)">
                  <rect x="-9" y="-5" width="18" height="12" rx="2" fill="#FDE68A" stroke="#B45309" strokeWidth="1.3" />
                  <path d="M -9 -2 Q -4 3 0 -2 Q 4 3 9 -2 L 9 -6 L -9 -6 Z" fill="#FB7185" />
                  <line x1="0" y1="-6" x2="0" y2="-16" stroke="#78350F" strokeWidth="1" />
                  <rect x="0" y="-18" width="14" height="8" rx="1" fill="#FFFBEB" stroke="#B45309" strokeWidth="0.8" />
                  <text x="7" y="-12" textAnchor="middle" fontSize="5" fill="#92400E">吃我</text>
                </g>
              )}

              {/* Prop in hand: Folding Fan */}
              {fanState === 'alice' && (
                <g transform="translate(42, -140) rotate(-18)">
                  <path
                    d="M 0 0 L -20 -26 A 30 30 0 0 1 20 -26 Z"
                    fill="#FEF08A"
                    stroke="#D97706"
                    strokeWidth="1.6"
                  />
                  <path d="M 0 0 L -9 -27 M 0 0 L 0 -29 M 0 0 L 9 -27" stroke="#B45309" strokeWidth="1" />
                  {isFanning && (
                    <g className="anim-wind">
                      <path d="M -26 -16 Q -42 -18 -52 -10" fill="none" stroke="#93C5FD" strokeWidth="2.8" strokeLinecap="round" />
                      <path d="M -24 -4 Q -40 -6 -50 2" fill="none" stroke="#BAE6FD" strokeWidth="2.2" strokeLinecap="round" />
                    </g>
                  )}
                </g>
              )}

              {/* Right Hand Circle */}
              <circle
                cx={
                  isCrouching
                    ? 66
                    : isSeeingCake
                      ? 56
                      : isInspectingJuice
                        ? 36
                        : isDrinking
                          ? 16
                          : isCheckingPockets
                            ? 24
                            : isFanning
                              ? 42
                              : isCrying
                                ? 12
                                : isAmazed
                                  ? 20
                                  : isLooking
                                    ? 22
                                    : isCalling
                                      ? 58
                                      : isDetermined
                                        ? 36
                                        : isFalling || isGrowPanic
                                          ? 50
                                          : isHappy
                                            ? 38
                                            : 28
                }
                cy={
                  isCrouching
                    ? -90
                    : isSeeingCake
                      ? -80
                      : isInspectingJuice
                        ? -138
                        : isDrinking
                          ? -136
                          : isCheckingPockets
                            ? -162
                            : isFanning
                              ? -138
                              : isCrying
                                ? -140
                                : isAmazed
                                  ? -136
                                  : isLooking
                                    ? -72
                                    : isCalling
                                      ? -76
                                      : isDetermined
                                        ? -138
                                        : isFalling || isGrowPanic
                                          ? -146
                                          : isHappy
                                            ? -72
                                            : -64
                }
                r="5.5"
                fill="#FDE4D0"
              />
            </g>

            {/* Head Assembly */}
            <g
              className={
                isLooking
                  ? 'anim-head-look'
                  : isGrowPanic
                    ? 'anim-head-shake'
                    : isHappy || isDrinking
                      ? 'anim-head-nod'
                      : ''
              }
            >
              <rect x="-6" y="-122" width="12" height="12" rx="4" fill="#FDE4D0" />
              <circle cx="0" cy="-144" r="27" fill="#FFE8D4" stroke="#E0B495" strokeWidth="1.4" />

              {/* Rosy cheeks */}
              <ellipse cx="-15" cy="-138" rx="4.5" ry="2.5" fill="#FCA5A5" opacity="0.68" />
              <ellipse cx="15" cy="-138" rx="4.5" ry="2.5" fill="#FCA5A5" opacity="0.68" />

              {/* Eyes */}
              {isCrying ? (
                <g>
                  <path d="M -14 -146 Q -9 -142 -4 -146" fill="none" stroke="#3B2F2F" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M 4 -146 Q 9 -142 14 -146" fill="none" stroke="#3B2F2F" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M -10 -140 Q -13 -133 -10 -130 Q -7 -133 -10 -140 Z" fill="#60A5FA" className="anim-tear" />
                  <path d="M 10 -140 Q 7 -133 10 -130 Q 13 -133 10 -140 Z" fill="#60A5FA" className="anim-tear" />
                </g>
              ) : (
                <g className="anim-blink">
                  <ellipse
                    cx="-10"
                    cy="-147"
                    rx={isAmazed || isGrowPanic ? 5.2 : 3.8}
                    ry={isAmazed || isGrowPanic ? 6 : 4.5}
                    fill="#1E3A8A"
                  />
                  <circle cx="-11" cy="-149" r="1.6" fill="#FFFFFF" />
                  <ellipse
                    cx="10"
                    cy="-147"
                    rx={isAmazed || isGrowPanic ? 5.2 : 3.8}
                    ry={isAmazed || isGrowPanic ? 6 : 4.5}
                    fill="#1E3A8A"
                  />
                  <circle cx="9" cy="-149" r="1.6" fill="#FFFFFF" />
                </g>
              )}

              {/* Eyebrows */}
              <path
                d={
                  isDetermined
                    ? 'M -15 -157 L -5 -153 M 5 -153 L 15 -157'
                    : isAmazed || isGrowPanic
                      ? 'M -16 -160 Q -10 -165 -4 -160 M 4 -160 Q 10 -165 16 -160'
                      : isInspectingJuice
                        ? 'M -15 -155 L -5 -157 M 5 -157 Q 10 -161 15 -156'
                        : 'M -15 -155 Q -10 -158 -5 -155 M 5 -155 Q 10 -158 15 -155'
                }
                fill="none"
                stroke="#9A6B19"
                strokeWidth="2.1"
                strokeLinecap="round"
              />

              {/* Mouth */}
              {isSpeaking && isPlaying ? (
                <ellipse
                  cx="0"
                  cy="-132"
                  rx="4.8"
                  ry="4.2"
                  fill="#B91C1C"
                  className="anim-talk"
                />
              ) : isAmazed || isGrowPanic || isCalling || isDrinking ? (
                <ellipse cx="0" cy="-132" rx="4.6" ry="5.2" fill="#B91C1C" />
              ) : isCrying ? (
                <path d="M -6 -130 Q 0 -135 6 -130" fill="none" stroke="#9F1239" strokeWidth="2.2" strokeLinecap="round" />
              ) : (
                <path d="M -6 -133 Q 0 -127 6 -133" fill="none" stroke="#9F1239" strokeWidth="2.1" strokeLinecap="round" />
              )}

              {/* Golden Bangs & Hair Crown */}
              <path
                d="M -27 -146 C -29 -170 -12 -176 0 -174 C 12 -176 29 -170 27 -146 C 22 -156 14 -160 6 -157 C 2 -156 -2 -156 -6 -157 C -14 -160 -22 -156 -27 -146 Z"
                fill="#F6C453"
                stroke="#9A6B19"
                strokeWidth="1.4"
              />

              {/* Black Headband & Bow */}
              <path
                d="M -24 -158 Q 0 -178 24 -158"
                fill="none"
                stroke="#1E1B18"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <g transform="translate(0, -172)">
                <path d="M 0 0 L -11 -7 L -9 5 Z" fill="#1E1B18" />
                <path d="M 0 0 L 11 -7 L 9 5 Z" fill="#1E1B18" />
                <circle cx="0" cy="0" r="3.2" fill="#374151" />
              </g>

              {/* Expressive Action Indicators */}
              {isLooking && (
                <text x="34" y="-168" fontSize="22" fontWeight="700" fill="#FDE047" className="anim-float-slow">
                  ？
                </text>
              )}
              {(isAmazed || isGrowPanic) && (
                <g className="anim-sparkle">
                  <path d="M -38 -164 L -35 -172 L -32 -164 L -24 -161 L -32 -158 L -35 -150 L -38 -158 L -46 -161 Z" fill="#FEF08A" />
                  <path d="M 36 -166 L 38 -172 L 40 -166 L 46 -164 L 40 -162 L 38 -156 L 36 -162 L 30 -164 Z" fill="#FEF08A" />
                </g>
              )}
              {isGrowPanic && (
                <path d="M -30 -152 Q -34 -144 -30 -140 Q -26 -144 -30 -152 Z" fill="#7DD3FC" className="anim-tear" />
              )}
              {isCalling && (
                <g transform="translate(26, -134)" opacity="0.85">
                  <path d="M 4 -6 Q 12 0 4 6" fill="none" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 11 -11 Q 22 0 11 11" fill="none" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
                </g>
              )}
            </g>
          </g>
        </g>
      </g>
    </g>
  );
};
