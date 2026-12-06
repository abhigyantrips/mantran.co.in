import { cn } from '@/lib/utils';

interface LeafDecorationProps {
  className?: string;
  position?: 'top-right' | 'bottom-left' | 'top-left' | 'bottom-right';
  opacity?: number;
}

const topRightAnchoredPositions = {
  'top-right': 'absolute top-0 right-0',
  'top-left': 'absolute top-0 left-0 -scale-x-100',
  'bottom-right': 'absolute right-0 bottom-0 -scale-y-100',
  'bottom-left': 'absolute bottom-0 left-0 -scale-x-100 -scale-y-100',
};

const bottomLeftAnchoredPositions = {
  'bottom-left': 'absolute bottom-0 left-0',
  'bottom-right': 'absolute right-0 bottom-0 -scale-x-100',
  'top-left': 'absolute top-0 left-0 -scale-y-100',
  'top-right': 'absolute top-0 right-0 -scale-x-100 -scale-y-100',
};

export const LeafDecoration1: React.FC<LeafDecorationProps> = ({
  className,
  position = 'top-right',
  opacity = 0.1,
}) => (
  <svg
    aria-hidden="true"
    className={cn(
      'text-primary pointer-events-none h-64 w-64 md:h-96 md:w-96',
      topRightAnchoredPositions[position],
      className
    )}
    style={{ opacity }}
    viewBox="0 0 420 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Main curving stem */}
    <path
      d="M416 6 C348 56 286 118 220 190 C170 245 128 286 84 328"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Upper-left side shoot */}
    <path
      d="M332 72 C276 76 220 92 162 118"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Lower-right side shoot */}
    <path
      d="M276 130 C282 190 268 252 240 312"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* Leaves along main stem */}
    <path
      d="M358 50 C338 14 294 8 278 24 C298 46 330 60 358 50 Z"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M354 48 C332 36 308 28 284 25"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M366 44 C396 68 408 112 392 134 C368 116 354 80 366 44 Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M368 48 C382 74 390 102 391 128"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M262 146 C228 112 174 114 152 136 C178 164 226 170 262 146 Z"
      fill="currentColor"
      fillOpacity="0.3"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M258 145 C224 140 190 138 158 136"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M222 188 C244 224 236 274 210 292 C190 264 196 218 222 188 Z"
      fill="currentColor"
      fillOpacity="0.26"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M221 192 C218 226 214 258 210 286"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M180 232 C146 206 100 212 82 234 C108 258 150 258 180 232 Z"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M176 232 C144 230 114 232 88 234"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M142 272 C164 302 158 344 136 358 C118 336 122 298 142 272 Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M141 276 C140 304 138 330 136 352"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M88 324 C56 322 30 342 22 368 C50 368 78 352 88 324 Z"
      fill="currentColor"
      fillOpacity="0.32"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M85 327 C66 340 46 352 28 364"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    {/* Leaves along upper-left shoot */}
    <path
      d="M254 84 C236 52 200 44 182 56 C198 78 228 90 254 84 Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M250 82 C228 72 206 64 188 58"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    <path
      d="M164 117 C134 106 102 118 92 140 C118 148 148 140 164 117 Z"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M160 119 C138 124 116 130 98 138"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    {/* Leaves along lower-right shoot */}
    <path
      d="M276 196 C312 186 344 202 352 224 C324 234 292 222 276 196 Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M280 198 C304 206 326 214 346 222"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    <path
      d="M262 254 C294 252 320 272 322 294 C294 298 270 282 262 254 Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M265 257 C286 268 304 280 318 291"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    <path
      d="M240 310 C222 338 224 370 242 386 C260 364 260 332 240 310 Z"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M240 314 C242 338 242 362 242 380"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />
  </svg>
);

export const LeafDecoration2: React.FC<LeafDecorationProps> = ({
  className,
  position = 'bottom-left',
  opacity = 0.08,
}) => (
  <svg
    aria-hidden="true"
    className={cn(
      'text-primary pointer-events-none h-72 w-72 md:h-[28rem] md:w-[28rem]',
      bottomLeftAnchoredPositions[position],
      className
    )}
    style={{ opacity }}
    viewBox="0 0 440 440"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Sweeping main stem */}
    <path
      d="M8 434 C66 360 134 280 212 200 C260 152 302 114 344 82"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Lower right-sweeping branch */}
    <path
      d="M98 326 C182 314 272 290 362 254"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Upper vertical-arching branch */}
    <path
      d="M148 268 C134 202 134 136 150 74"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    {/* Main stem leaves */}
    <path
      d="M74 352 C46 314 48 264 74 244 C98 272 100 318 74 352 Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M74 346 C72 312 72 280 74 250"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M188 224 C162 184 168 134 196 116 C220 144 216 192 188 224 Z"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M189 218 C190 184 192 152 196 122"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M214 198 C252 204 294 188 308 162 C276 150 236 164 214 198 Z"
      fill="currentColor"
      fillOpacity="0.26"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M218 196 C248 184 276 174 302 164"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M266 148 C246 114 256 72 280 58 C298 84 292 122 266 148 Z"
      fill="currentColor"
      fillOpacity="0.26"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M268 144 C272 114 276 88 280 64"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M292 124 C326 132 362 120 374 98 C348 86 314 96 292 124 Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M296 122 C322 114 346 106 368 100"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    <path
      d="M342 84 C368 78 394 58 402 32 C374 34 350 54 342 84 Z"
      fill="currentColor"
      fillOpacity="0.32"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M345 81 C364 66 382 52 396 38"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />

    {/* Lower-right branch leaves */}
    <path
      d="M174 312 C196 276 238 260 264 270 C246 298 208 318 174 312 Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M179 310 C206 296 232 284 258 272"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    <path
      d="M210 304 C230 338 266 354 292 346 C276 318 242 298 210 304 Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M215 306 C240 320 264 334 286 344"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    <path
      d="M286 284 C308 254 344 244 366 254 C348 278 316 290 286 284 Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M290 282 C314 272 338 262 360 256"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    <path
      d="M360 255 C388 256 414 242 424 220 C398 216 372 230 360 255 Z"
      fill="currentColor"
      fillOpacity="0.3"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M364 253 C384 242 402 232 418 223"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    {/* Upper-arching branch leaves */}
    <path
      d="M138 202 C104 190 80 162 82 138 C108 144 134 170 138 202 Z"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M136 198 C118 178 102 160 86 144"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    <path
      d="M140 136 C112 118 98 88 106 66 C130 78 144 106 140 136 Z"
      fill="currentColor"
      fillOpacity="0.26"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M138 132 C126 110 116 90 109 72"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />

    <path
      d="M150 76 C168 54 172 26 158 10 C138 28 136 56 150 76 Z"
      fill="currentColor"
      fillOpacity="0.3"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M150 72 C154 50 156 32 158 16"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />
  </svg>
);
