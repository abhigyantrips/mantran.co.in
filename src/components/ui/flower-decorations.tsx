import { cn } from '@/lib/utils';

export type FlowerType =
  | 'lotus'
  | 'lavender'
  | 'chamomile'
  | 'rose'
  | 'sunflower'
  | 'marigold'
  | 'lily'
  | 'blossom';

interface FlowerDecorationProps {
  flower: FlowerType;
  className?: string;
}

function LotusFlower({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stem & base */}
      <path
        d="M112 174 C106 154 102 140 96 126"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Outer left & right petals */}
      <path
        d="M92 124 C56 124 28 106 20 82 C46 80 74 96 92 124 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M96 124 C132 124 160 106 168 82 C142 80 114 96 96 124 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Mid left & right petals */}
      <path
        d="M94 124 C66 106 48 76 50 48 C74 60 90 88 94 124 Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M94 124 C122 106 140 76 138 48 C114 60 98 88 94 124 Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Center upright petal */}
      <path
        d="M94 124 C74 92 74 52 94 24 C114 52 114 92 94 124 Z"
        fill="currentColor"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Delicate petal veins */}
      <path
        d="M94 120 L94 38 M92 120 C76 96 64 74 56 56 M96 120 C112 96 124 74 132 56"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      {/* Floating water ripple */}
      <path
        d="M44 138 C68 145 120 145 144 138"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LavenderFlower({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Main tall stem */}
      <path
        d="M116 196 C108 152 96 106 84 26"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Secondary stem */}
      <path
        d="M126 196 C132 156 142 118 152 66"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Slender leaves at base */}
      <path
        d="M110 172 C88 156 68 136 58 118 C78 128 98 148 110 172 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M128 168 C144 152 158 138 168 122 C152 134 138 148 128 168 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* Main spike florets */}
      {[
        { cx: 84, cy: 28, rx: 6, ry: 10, rot: -10 },
        { cx: 76, cy: 46, rx: 6, ry: 10, rot: -32 },
        { cx: 96, cy: 44, rx: 6, ry: 10, rot: 16 },
        { cx: 78, cy: 66, rx: 6.5, ry: 10.5, rot: -30 },
        { cx: 100, cy: 62, rx: 6.5, ry: 10.5, rot: 18 },
        { cx: 82, cy: 86, rx: 7, ry: 11, rot: -28 },
        { cx: 104, cy: 82, rx: 7, ry: 11, rot: 18 },
        { cx: 87, cy: 106, rx: 6.5, ry: 10, rot: -26 },
        { cx: 108, cy: 102, rx: 6.5, ry: 10, rot: 16 },
      ].map((bud, idx) => (
        <ellipse
          key={`main-${idx}`}
          cx={bud.cx}
          cy={bud.cy}
          rx={bud.rx}
          ry={bud.ry}
          transform={`rotate(${bud.rot} ${bud.cx} ${bud.cy})`}
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      ))}
      {/* Secondary spike florets */}
      {[
        { cx: 152, cy: 66, rx: 5, ry: 8.5, rot: 14 },
        { cx: 140, cy: 82, rx: 5.5, ry: 8.5, rot: -16 },
        { cx: 158, cy: 86, rx: 5.5, ry: 8.5, rot: 34 },
        { cx: 136, cy: 100, rx: 5.5, ry: 9, rot: -14 },
        { cx: 154, cy: 104, rx: 5.5, ry: 9, rot: 34 },
        { cx: 132, cy: 118, rx: 5, ry: 8.5, rot: -12 },
        { cx: 149, cy: 122, rx: 5, ry: 8.5, rot: 32 },
      ].map((bud, idx) => (
        <ellipse
          key={`sub-${idx}`}
          cx={bud.cx}
          cy={bud.cy}
          rx={bud.rx}
          ry={bud.ry}
          transform={`rotate(${bud.rot} ${bud.cx} ${bud.cy})`}
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

function ChamomileFlower({ className }: { className?: string }) {
  const petalAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stem & delicate leaf */}
      <path
        d="M96 102 C94 134 102 156 116 176"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M98 144 C78 140 64 148 56 160 C72 162 88 156 98 144 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Radiating daisy petals */}
      <g transform="translate(96 86)">
        {petalAngles.map((angle) => (
          <path
            key={angle}
            d="M0 -18 C-7 -34 -7 -54 0 -62 C7 -54 7 -34 0 -18 Z"
            transform={`rotate(${angle})`}
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        ))}
        {/* Textured center */}
        <circle
          cx="0"
          cy="0"
          r="19"
          fill="currentColor"
          fillOpacity="0.32"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="0"
          cy="0"
          r="12"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 3"
          strokeOpacity="0.7"
        />
      </g>
    </svg>
  );
}

function RoseFlower({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stem & leaves */}
      <path
        d="M98 118 C100 142 108 160 118 176"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M102 146 C78 134 54 138 42 152 C60 164 84 162 102 146 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M106 154 C126 142 146 144 158 156 C142 168 122 166 106 154 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      {/* Outer petals */}
      <path
        d="M96 34 C126 30 150 52 146 82 C144 106 122 124 96 122 C66 124 44 104 46 76 C48 48 70 34 96 34 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Mid layered petals */}
      <path
        d="M54 78 C54 48 80 34 106 42 C132 50 140 76 128 98 C116 118 86 122 68 106"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M134 74 C132 52 110 42 88 46 C66 50 56 72 64 92 C72 110 98 116 116 104"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Inner spiral bud */}
      <path
        d="M96 76 C102 70 110 74 108 82 C106 92 92 96 84 88 C74 78 80 62 94 58 C110 54 124 68 120 86 C116 102 96 110 80 102"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle
        cx="95"
        cy="78"
        r="14"
        fill="currentColor"
        fillOpacity="0.26"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function SunflowerFlower({ className }: { className?: string }) {
  const outerAngles = Array.from({ length: 16 }, (_, i) => i * 22.5);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stem */}
      <path
        d="M98 122 C100 144 106 160 116 176"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <g transform="translate(96 88)">
        {/* Back petals */}
        {outerAngles.map((angle) => (
          <path
            key={`back-${angle}`}
            d="M0 -24 C-8 -40 -7 -58 0 -68 C7 -58 8 -40 0 -24 Z"
            transform={`rotate(${angle + 11.25})`}
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        ))}
        {/* Front petals */}
        {outerAngles.map((angle) => (
          <path
            key={`front-${angle}`}
            d="M0 -24 C-7 -38 -6 -54 0 -64 C6 -54 7 -38 0 -24 Z"
            transform={`rotate(${angle})`}
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        ))}
        {/* Seed disk */}
        <circle
          cx="0"
          cy="0"
          r="26"
          fill="currentColor"
          fillOpacity="0.34"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle
          cx="0"
          cy="0"
          r="19"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 3"
          strokeOpacity="0.7"
        />
        <circle
          cx="0"
          cy="0"
          r="10"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 3"
          strokeOpacity="0.7"
        />
      </g>
    </svg>
  );
}

function MarigoldFlower({ className }: { className?: string }) {
  const outerAngles = Array.from({ length: 10 }, (_, i) => i * 36);
  const innerAngles = Array.from({ length: 8 }, (_, i) => i * 45 + 18);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stem */}
      <path
        d="M98 134 C102 152 108 164 116 176"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g transform="translate(96 90)">
        {/* Outer scalloped petals */}
        {outerAngles.map((angle) => (
          <path
            key={`outer-${angle}`}
            d="M0 -14 C-16 -24 -20 -48 -8 -58 C-3 -54 3 -54 8 -58 C20 -48 16 -24 0 -14 Z"
            transform={`rotate(${angle})`}
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        ))}
        {/* Inner ruffled petals */}
        {innerAngles.map((angle) => (
          <path
            key={`inner-${angle}`}
            d="M0 -10 C-12 -18 -14 -34 -5 -40 C0 -37 0 -37 5 -40 C14 -34 12 -18 0 -10 Z"
            transform={`rotate(${angle})`}
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        ))}
        {/* Dense marigold crown */}
        <circle
          cx="0"
          cy="0"
          r="14"
          fill="currentColor"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}

function LilyFlower({ className }: { className?: string }) {
  const petalAngles = [-52, 0, 52, 115, 180, 245];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stem */}
      <path
        d="M104 114 C112 138 122 158 136 176"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g transform="translate(94 86)">
        {petalAngles.map((angle, idx) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M0 0 C-14 -18 -14 -48 0 -68 C14 -48 14 -18 0 0 Z"
              fill="currentColor"
              fillOpacity={idx % 2 === 0 ? '0.26' : '0.18'}
              stroke="currentColor"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <path
              d="M0 -6 L0 -54"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.6"
              strokeLinecap="round"
            />
          </g>
        ))}
        {/* Graceful stamens */}
        {[-32, -10, 14, 38].map((angle) => (
          <g key={`stamen-${angle}`} transform={`rotate(${angle})`}>
            <path
              d="M0 0 C2 -14 4 -24 2 -32"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <ellipse
              cx="2"
              cy="-34"
              rx="3"
              ry="1.8"
              fill="currentColor"
              fillOpacity="0.65"
            />
          </g>
        ))}
        <circle
          cx="0"
          cy="0"
          r="5"
          fill="currentColor"
          fillOpacity="0.4"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}

function BlossomBranchFlower({ className }: { className?: string }) {
  const fivePetals = [0, 72, 144, 216, 288];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Sweeping branch */}
      <path
        d="M196 144 C150 132 106 112 60 76 C44 64 30 50 18 36"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M128 118 C132 94 142 74 158 54"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Leaf accents */}
      <path
        d="M84 92 C66 106 54 122 50 138 C68 134 82 118 84 92 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Large blossom */}
      <g transform="translate(114 96)">
        {fivePetals.map((angle) => (
          <path
            key={`b1-${angle}`}
            d="M0 -6 C-12 -14 -16 -32 -4 -38 C0 -34 0 -34 4 -38 C16 -32 12 -14 0 -6 Z"
            transform={`rotate(${angle})`}
            fill="currentColor"
            fillOpacity="0.26"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        ))}
        <circle
          cx="0"
          cy="0"
          r="7"
          fill="currentColor"
          fillOpacity="0.38"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </g>
      {/* Medium blossom */}
      <g transform="translate(56 62) scale(0.72)">
        {fivePetals.map((angle) => (
          <path
            key={`b2-${angle}`}
            d="M0 -6 C-12 -14 -16 -32 -4 -38 C0 -34 0 -34 4 -38 C16 -32 12 -14 0 -6 Z"
            transform={`rotate(${angle + 22})`}
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        ))}
        <circle
          cx="0"
          cy="0"
          r="7"
          fill="currentColor"
          fillOpacity="0.38"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </g>
      {/* Small blossom */}
      <g transform="translate(158 54) scale(0.55)">
        {fivePetals.map((angle) => (
          <path
            key={`b3-${angle}`}
            d="M0 -6 C-12 -14 -16 -32 -4 -38 C0 -34 0 -34 4 -38 C16 -32 12 -14 0 -6 Z"
            transform={`rotate(${angle + 10})`}
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ))}
        <circle
          cx="0"
          cy="0"
          r="7"
          fill="currentColor"
          fillOpacity="0.38"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}

const flowerComponents: Record<FlowerType, React.FC<{ className?: string }>> = {
  lotus: LotusFlower,
  lavender: LavenderFlower,
  chamomile: ChamomileFlower,
  rose: RoseFlower,
  sunflower: SunflowerFlower,
  marigold: MarigoldFlower,
  lily: LilyFlower,
  blossom: BlossomBranchFlower,
};

export function FlowerDecoration({ flower, className }: FlowerDecorationProps) {
  const FlowerSvg = flowerComponents[flower];

  return (
    <FlowerSvg className={cn('pointer-events-none select-none', className)} />
  );
}
