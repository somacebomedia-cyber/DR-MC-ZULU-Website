import { motion } from 'motion/react';

interface ClinicEmblemProps {
  size?: number;
  className?: string;
  animatePulse?: boolean;
  inverted?: boolean;
  showOuterRing?: boolean;
}

/**
 * Exact vector recreation of the Dr MC Zulu Medical Centre emblem
 * from the De Bruyn Mall signage and clinic posters:
 * - Thin outer navy ring
 * - Teal-blue heart with white ECG heartbeat waveform inside
 * - White-bordered deep navy medical cross on the right flank
 * - Tapered teal cradling crescent beneath the heart
 */
export function ClinicEmblem({
  size = 120,
  className = '',
  animatePulse = false,
  inverted = false,
  showOuterRing = true,
}: ClinicEmblemProps) {
  const ringStroke = inverted ? '#FFFFFF' : '#18223A';
  const crossFill = inverted ? '#FFFFFF' : '#18223A';
  const cutoutColor = inverted ? '#18223A' : '#FFFFFF';
  const ecgStroke = inverted ? '#18223A' : '#FFFFFF';
  const heartFill = '#0E939C';

  // Single unified cross path so the cutout border wraps cleanly around the entire plus shape
  const crossPath =
    'M 131 74 H 149 V 95 H 170 V 113 H 149 V 134 H 131 V 113 H 110 V 95 H 131 Z';

  // Exact ECG heartbeat waveform across the teal heart
  const ecgPath =
    'M 34 96 L 51 96 L 62 67 L 72 131 L 84 85 L 91 101 L 97 96 L 116 96';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Dr MC Zulu Medical Centre teal heart with heartbeat line and medical cross emblem"
    >
      {/* Clean circular backing when needed for sharp contrast */}
      {showOuterRing && (
        <circle
          cx="100"
          cy="100"
          r="94"
          fill={inverted ? '#18223A' : '#FFFFFF'}
          stroke={ringStroke}
          strokeWidth="3.2"
        />
      )}

      {/* Teal-blue heart matching the posters and signage */}
      <path
        d="M 92 152 C 88 148, 39 117, 39 84 C 39 63, 55 49, 73 49 C 83 49, 89 55, 92 62 C 95 55, 102 49, 112 49 C 130 49, 145 63, 145 84 C 145 117, 96 148, 92 152 Z"
        fill={heartFill}
      />

      {/* Graceful tapered teal cradling crescent beneath the heart */}
      <path
        d="M 48 143 C 54 166, 98 178, 146 146 C 147.5 145, 148.5 147, 147 148.5 C 122 175, 84 182, 58 168 C 48 162, 44 152, 46.5 143.5 C 46.8 142.3, 47.7 142.2, 48 143 Z"
        fill={heartFill}
      />

      {/* ECG heartbeat squiggly line inside the heart */}
      {animatePulse ? (
        <motion.path
          d={ecgPath}
          stroke={ecgStroke}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
      ) : (
        <path
          d={ecgPath}
          stroke={ecgStroke}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Crisp separation cutout behind the medical cross */}
      <path
        d={crossPath}
        fill={cutoutColor}
        stroke={cutoutColor}
        strokeWidth="9"
        strokeLinejoin="round"
      />

      {/* Deep navy medical cross */}
      <path d={crossPath} fill={crossFill} stroke={crossFill} strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Bold horizontal directional arrow echoing the standing De Bruyn Mall wayfinding sign
 * ("INDAWO KA DOKOTELA ->")
 */
export function WayfindingArrow({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 0 13 H 366 V 2 L 418 22 L 366 42 V 31 H 0 V 13 Z"
        fill="currentColor"
      />
    </svg>
  );
}
