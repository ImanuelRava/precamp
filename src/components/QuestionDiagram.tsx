import type { DiagramId } from '../types';

interface QuestionDiagramProps {
  id: DiagramId;
}

const MATH_FONT = "'KaTeX_Main', 'Times New Roman', Georgia, serif";
const MATH_ITALIC_FONT = "'KaTeX_Math', 'Times New Roman', Georgia, serif";

/**
 * Exact painter's-algorithm isometric voxel cube renderer.
 * Coordinates: x in [0..n-1] (front-right), y in [0..n-1] (front-left), z in [0..n-1] (up).
 */
function IsoVoxelCube({
  size,
  isPresent,
  label,
  voxelColors,
  caption,
}: {
  size: number;
  isPresent: (x: number, y: number, z: number) => boolean;
  label: string;
  voxelColors?: (x: number, y: number, z: number) => [string, string, string];
  caption?: string;
}) {
  const s = size >= 4 ? 20 : 26;
  const dx = s * 0.866;
  const dy = s * 0.5;
  const ox = 140;
  const oy = size >= 4 ? 102 : 102;

  const project = (x: number, y: number, z: number): [number, number] => [
    ox + (x - y) * dx,
    oy + (x + y) * dy - z * s,
  ];

  const voxels: { x: number; y: number; z: number }[] = [];
  for (let z = 0; z < size; z++) {
    for (let x = 0; x < size; x++) {
      for (let y = 0; y < size; y++) {
        if (isPresent(x, y, z)) {
          voxels.push({ x, y, z });
        }
      }
    }
  }

  // Painter's order: back to front, bottom to top
  voxels.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z);

  const pts = (coords: [number, number][]) =>
    coords.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox="0 0 280 212"
      className="h-auto w-full max-w-[290px]"
      role="img"
      aria-label={label}
    >
      {voxels.map(({ x, y, z }) => {
        const top = pts([
          project(x, y, z + 1),
          project(x + 1, y, z + 1),
          project(x + 1, y + 1, z + 1),
          project(x, y + 1, z + 1),
        ]);
        const leftFace = pts([
          project(x, y + 1, z + 1),
          project(x + 1, y + 1, z + 1),
          project(x + 1, y + 1, z),
          project(x, y + 1, z),
        ]);
        const rightFace = pts([
          project(x + 1, y, z + 1),
          project(x + 1, y + 1, z + 1),
          project(x + 1, y + 1, z),
          project(x + 1, y, z),
        ]);

        const [topFill, leftFill, rightFill] = voxelColors
          ? voxelColors(x, y, z)
          : ['#F8FAFC', '#DBEAFE', '#93C5FD'];

        return (
          <g key={`${x}-${y}-${z}`}>
            <polygon points={top} fill={topFill} stroke="#1E3A8A" strokeWidth="1" strokeLinejoin="round" />
            <polygon points={leftFace} fill={leftFill} stroke="#1E3A8A" strokeWidth="1" strokeLinejoin="round" />
            <polygon points={rightFace} fill={rightFill} stroke="#1E3A8A" strokeWidth="1" strokeLinejoin="round" />
          </g>
        );
      })}
      <text x="140" y="202" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
        {caption ?? `${size} × ${size} × ${size} solid with removed unit cubes`}
      </text>
    </svg>
  );
}

/** Exact regular n-gon points centered at (cx, cy) with radius r */
function regularPolygonPoints(cx: number, cy: number, r: number, sides: number, offsetDeg = -90): string {
  return Array.from({ length: sides }, (_, i) => {
    const rad = ((offsetDeg + (360 / sides) * i) * Math.PI) / 180;
    return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
  }).join(' ');
}

export function QuestionDiagram({ id }: QuestionDiagramProps) {
  return (
    <div className="my-5 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-6">
      {/* ---------- PAPER A GEOMETRY FIGURES (100% numeric, zero variables) ---------- */}

      {id === 'paperA_bisect_rect' && (
        <svg
          viewBox="0 0 290 165"
          className="h-auto w-full max-w-[290px]"
          role="img"
          aria-label="12 cm by 5 cm rectangle cut vertically down the middle into two 6 cm by 5 cm rectangles"
        >
          {/* Outer 12×5 (scale 16px/cm -> 192×80) */}
          <rect x="52" y="34" width="96" height="80" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          <rect x="148" y="34" width="96" height="80" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          {/* Dashed cut line */}
          <line x1="148" y1="22" x2="148" y2="126" stroke="#1D4ED8" strokeWidth="1.8" strokeDasharray="5 4" />
          {/* Labels */}
          <text x="29" y="79" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            5 cm
          </text>
          <text x="148" y="139" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            12 cm
          </text>
          <text x="100" y="25" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontFamily={MATH_FONT}>
            6 cm
          </text>
          <text x="196" y="25" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontFamily={MATH_FONT}>
            6 cm
          </text>
          <text x="148" y="157" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>
            2 identical rectangles
          </text>
        </svg>
      )}

      {id === 'paperA_three_squares_row' && (
        <svg
          viewBox="0 0 290 140"
          className="h-auto w-full max-w-[290px]"
          role="img"
          aria-label="Three identical squares placed edge-to-edge in a single row forming a rectangle with perimeter 32 cm"
        >
          <rect x="40" y="26" width="210" height="70" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          <line x1="110" y1="26" x2="110" y2="96" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="180" y1="26" x2="180" y2="96" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="5 4" />
          {/* Equal segment tick marks on top, bottom, and sides */}
          {[75, 145, 215].map((tx) => (
            <g key={tx}>
              <line x1={tx} y1="21" x2={tx} y2="31" stroke="#0F172A" strokeWidth="1.5" />
              <line x1={tx} y1="91" x2={tx} y2="101" stroke="#0F172A" strokeWidth="1.5" />
            </g>
          ))}
          <line x1="35" y1="61" x2="45" y2="61" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="245" y1="61" x2="255" y2="61" stroke="#0F172A" strokeWidth="1.5" />
          <text x="145" y="122" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            Perimeter = 32 cm
          </text>
        </svg>
      )}

      {id === 'paperA_square_3x3' && (
        <svg
          viewBox="0 0 240 175"
          className="h-auto w-full max-w-[240px]"
          role="img"
          aria-label="Square of perimeter 36 cm divided into a 3 by 3 grid of 9 identical smaller squares"
        >
          {/* Outer square: 120×120 centered */}
          <rect x="60" y="20" width="120" height="120" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          {/* Highlight one small square */}
          <rect x="60" y="20" width="40" height="40" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Grid lines */}
          <line x1="100" y1="20" x2="100" y2="140" stroke="#334155" strokeWidth="1.4" />
          <line x1="140" y1="20" x2="140" y2="140" stroke="#334155" strokeWidth="1.4" />
          <line x1="60" y1="60" x2="180" y2="60" stroke="#334155" strokeWidth="1.4" />
          <line x1="60" y1="100" x2="180" y2="100" stroke="#334155" strokeWidth="1.4" />
          <text x="80" y="45" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>
            ?
          </text>
          <text x="120" y="162" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            Perimeter = 36 cm (3 × 3 grid)
          </text>
        </svg>
      )}

      {id === 'paperA_rect_2to1' && (
        <svg
          viewBox="0 0 280 155"
          className="h-auto w-full max-w-[280px]"
          role="img"
          aria-label="Rectangle with length equal to twice its width and perimeter 36 m"
        >
          <rect x="52" y="34" width="176" height="88" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          <line x1="140" y1="34" x2="140" y2="122" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Tick marks */}
          <line x1="96" y1="29" x2="96" y2="39" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="184" y1="29" x2="184" y2="39" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="47" y1="78" x2="57" y2="78" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="223" y1="78" x2="233" y2="78" stroke="#0F172A" strokeWidth="1.5" />
          <text x="140" y="23" textAnchor="middle" fontSize="12.5" fill="#1D4ED8" fontFamily={MATH_FONT}>
            Length = 2 × width
          </text>
          <text x="29" y="82" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>
            1
          </text>
          <text x="96" y="82" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>
            1
          </text>
          <text x="184" y="82" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>
            1
          </text>
          <text x="140" y="143" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            Perimeter = 36 m
          </text>
        </svg>
      )}

      {id === 'paperA_area_24_rect' && (
        <svg
          viewBox="0 0 280 150"
          className="h-auto w-full max-w-[280px]"
          role="img"
          aria-label="Rectangle with area 24 square cm and unknown whole-number sides"
        >
          <rect x="64" y="26" width="152" height="82" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          <text x="140" y="72" textAnchor="middle" fontSize="14.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>
            Area = 24 cm²
          </text>
          <text x="41" y="72" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            ? cm
          </text>
          <text x="140" y="128" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            ? cm (whole-number sides)
          </text>
        </svg>
      )}

      {id === 'paperA_square_5strips' && (
        <svg
          viewBox="0 0 270 175"
          className="h-auto w-full max-w-[270px]"
          role="img"
          aria-label="Square of perimeter 40 cm divided into 5 identical rectangular strips by 4 parallel cuts"
        >
          {/* Outer square: 120×120 at (65, 22) */}
          <rect x="65" y="22" width="120" height="120" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          {/* Highlight top strip */}
          <rect x="65" y="22" width="120" height="24" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.5" />
          {[46, 70, 94, 118].map((cy) => (
            <line key={cy} x1="65" y1={cy} x2="185" y2={cy} stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="5 3" />
          ))}
          <text x="125" y="38" textAnchor="middle" fontSize="11.5" fill="#1E3A8A" fontFamily={MATH_FONT}>
            1 strip (?)
          </text>
          <text x="223" y="86" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>
            5 equal strips
          </text>
          <text x="125" y="162" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            Perimeter = 40 cm
          </text>
        </svg>
      )}

      {id === 'paperA_overlap_squares' && (
        <svg
          viewBox="0 0 280 180"
          className="h-auto w-full max-w-[280px]"
          role="img"
          aria-label="8 cm square overlapping a 5 cm square in a 2 cm by 2 cm corner region"
        >
          {/* Scale: 12px/cm. Large 8×8: x=[64..160], y=[58..154]. Small 5×5: x=[136..196], y=[22..82]. Overlap 2×2: x=[136..160], y=[58..82]. */}
          <rect x="64" y="58" width="96" height="96" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          <rect x="136" y="22" width="60" height="60" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" fillOpacity="0.85" />
          <rect x="136" y="58" width="24" height="24" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Labels */}
          <text x="41" y="110" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            8 cm
          </text>
          <text x="112" y="171" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            8 cm
          </text>
          <text x="166" y="15" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>
            5 cm
          </text>
          <text x="219" y="56" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>
            5 cm
          </text>
          <text x="148" y="74" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>
            2×2
          </text>
        </svg>
      )}

      {id === 'paperA_cube_missing_corner' && (
        <IsoVoxelCube
          size={3}
          label="3 by 3 by 3 cube missing a 2 by 2 by 1 section from the top-front-right corner and 1 unit cube directly beneath its front-most corner"
          isPresent={(x, y, z) => {
            if (z === 2 && x >= 1 && y >= 1) return false;
            if (z === 1 && x === 2 && y === 2) return false;
            return true;
          }}
        />
      )}

      {id === 'paperA_cube_tunnel' && (
        <IsoVoxelCube
          size={3}
          label="3 by 3 by 3 cube pierced by three perpendicular 1 by 1 central tunnels through opposite faces"
          isPresent={(x, y, z) => {
            if (x === 1 && y === 1) return false;
            if (x === 1 && z === 1) return false;
            if (y === 1 && z === 1) return false;
            return true;
          }}
        />
      )}

      {id === 'paperA_grid_avoid' && (
        <svg
          viewBox="0 0 280 175"
          className="h-auto w-full max-w-[280px]"
          role="img"
          aria-label="3 by 2 lattice grid from (0,0) to (3,2) with blocked vertex at (1,1)"
        >
          {[0, 1, 2, 3].map((i) => (
            <line
              key={`v-${i}`}
              x1={56 + i * 56}
              y1={32}
              x2={56 + i * 56}
              y2={132}
              stroke="#334155"
              strokeWidth="1.6"
            />
          ))}
          {[0, 1, 2].map((j) => (
            <line
              key={`h-${j}`}
              x1={56}
              y1={32 + j * 50}
              x2={224}
              y2={32 + j * 50}
              stroke="#334155"
              strokeWidth="1.6"
            />
          ))}
          {/* Blocked vertex at (1,1) -> x=112, y=82 */}
          <circle cx="112" cy="82" r="9" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
          <line x1="107" y1="77" x2="117" y2="87" stroke="#B91C1C" strokeWidth="1.8" />
          <line x1="117" y1="77" x2="107" y2="87" stroke="#B91C1C" strokeWidth="1.8" />
          <text x="126" y="75" fontSize="11.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>
            (1, 1)
          </text>
          {/* Start & End */}
          <circle cx="56" cy="132" r="5" fill="#1D4ED8" />
          <text x="20" y="150" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>
            Start (0, 0)
          </text>
          <circle cx="224" cy="32" r="5" fill="#0F172A" />
          <text x="188" y="21" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>
            End (3, 2)
          </text>
          <text x="140" y="166" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Steps: 1 right or 1 up · (1, 1) blocked
          </text>
        </svg>
      )}

      {id === 'paperA_grid_pass' && (
        <svg
          viewBox="0 0 300 175"
          className="h-auto w-full max-w-[300px]"
          role="img"
          aria-label="4 by 2 lattice grid from (0,0) to (4,2) requiring passage through vertex (2,1)"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={`v-${i}`}
              x1={46 + i * 52}
              y1={32}
              x2={46 + i * 52}
              y2={132}
              stroke="#334155"
              strokeWidth="1.6"
            />
          ))}
          {[0, 1, 2].map((j) => (
            <line
              key={`h-${j}`}
              x1={46}
              y1={32 + j * 50}
              x2={254}
              y2={32 + j * 50}
              stroke="#334155"
              strokeWidth="1.6"
            />
          ))}
          {/* Required vertex at (2,1) -> x=150, y=82 */}
          <circle cx="150" cy="82" r="7" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
          <text x="160" y="75" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>
            (2, 1)
          </text>
          {/* Start & End */}
          <circle cx="46" cy="132" r="5" fill="#0F172A" />
          <text x="12" y="150" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>
            Start (0, 0)
          </text>
          <circle cx="254" cy="32" r="5" fill="#0F172A" />
          <text x="218" y="21" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>
            End (4, 2)
          </text>
          <text x="150" y="166" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Must pass through (2, 1) · steps: 1 right or 1 up
          </text>
        </svg>
      )}

      {id === 'paperA_u_notch' && (
        <svg
          viewBox="0 0 290 175"
          className="h-auto w-full max-w-[290px]"
          role="img"
          aria-label="10 cm by 6 cm rectangle with a 2 cm wide by 3 cm deep rectangular notch removed from the top edge"
        >
          <path
            d="M 45 30 L 125 30 L 125 90 L 165 90 L 165 30 L 245 30 L 245 150 L 45 150 Z"
            fill="#EFF6FF"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="125" y1="30" x2="165" y2="30" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="145" y="168" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            10 cm
          </text>
          <text x="24" y="94" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            6 cm
          </text>
          <text x="145" y="22" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontFamily={MATH_FONT}>
            2 cm
          </text>
          <text x="116" y="64" textAnchor="end" fontSize="12" fill="#1D4ED8" fontFamily={MATH_FONT}>
            3 cm
          </text>
        </svg>
      )}

      {id === 'paperA_triangle_dots' && (
        <svg viewBox="0 0 260 155" className="h-auto w-full max-w-[260px]" role="img" aria-label="Dot triangle with 4 rows containing 1, 2, 3, and 4 dots">
          {[0, 1, 2, 3].map((row) =>
            Array.from({ length: row + 1 }).map((_, col) => {
              const cx = 130 - row * 18 + col * 36;
              const cy = 28 + row * 32;
              return <circle key={`${row}-${col}`} cx={cx} cy={cy} r={8.5} fill="#1E3A8A" />;
            })
          )}
          <text x="224" y="32" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Row 1 (1)</text>
          <text x="224" y="64" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Row 2 (2)</text>
          <text x="224" y="96" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Row 3 (3)</text>
          <text x="224" y="128" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Row 4 (4)</text>
        </svg>
      )}

      {id === 'paperA_blocks' && (
        <svg viewBox="0 0 240 160" className="h-auto w-full max-w-[240px]" role="img" aria-label="Top-down 2 by 2 grid of cube stacks with heights 3, 2, 2, and 1">
          <text x="120" y="20" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Top down stack heights (2 × 2 grid)</text>
          <rect x="60" y="36" width="56" height="52" rx="6" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.5" />
          <text x="88" y="67" textAnchor="middle" fontSize="18" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>3</text>
          <rect x="124" y="36" width="56" height="52" rx="6" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.5" />
          <text x="152" y="67" textAnchor="middle" fontSize="18" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>2</text>
          <rect x="60" y="96" width="56" height="52" rx="6" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.5" />
          <text x="88" y="127" textAnchor="middle" fontSize="18" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>2</text>
          <rect x="124" y="96" width="56" height="52" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.5" />
          <text x="152" y="127" textAnchor="middle" fontSize="18" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>1</text>
        </svg>
      )}

      {/* ---------- PAPER B ---------- */}

      {id === 'paperB_grid_rect' && (
        <svg viewBox="0 0 280 185" className="h-auto w-full max-w-[280px]" role="img" aria-label="6 cm by 5 cm rectangle with a 3 cm by 2 cm corner removed">
          <path
            d="M 55 30 L 145 30 L 145 78 L 225 78 L 225 150 L 55 150 Z"
            fill="#EFF6FF"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <path
            d="M 145 30 L 225 30 L 225 78"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <text x="140" y="169" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>6 cm</text>
          <text x="33" y="94" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>5 cm</text>
          <text x="185" y="22" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>3 cm</text>
          <text x="247" y="58" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>2 cm</text>
        </svg>
      )}

      {id === 'paperB_square_p36' && (
        <svg viewBox="0 0 240 165" className="h-auto w-full max-w-[240px]" role="img" aria-label="Square with perimeter 36 cm">
          <rect x="65" y="20" width="110" height="110" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          {/* Tick marks showing 4 equal sides */}
          <line x1="120" y1="15" x2="120" y2="25" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="120" y1="125" x2="120" y2="135" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="60" y1="75" x2="70" y2="75" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="170" y1="75" x2="180" y2="75" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="120" y="80" textAnchor="middle" fontSize="14" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>
            Area = ?
          </text>
          <text x="120" y="153" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>
            Perimeter = 36 cm
          </text>
        </svg>
      )}

      {id === 'paperB_log_cuts' && (
        <svg viewBox="0 0 300 130" className="h-auto w-full max-w-[300px]" role="img" aria-label="Wooden log divided into 6 equal pieces by 5 cuts">
          {/* Log cylinder body */}
          <rect x="30" y="38" width="240" height="44" rx="8" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          {/* 5 dashed cut lines producing 6 pieces */}
          {[70, 110, 150, 190, 230].map((cx) => (
            <g key={cx}>
              <line x1={cx} y1="26" x2={cx} y2="94" stroke="#B91C1C" strokeWidth="1.6" strokeDasharray="4 3" />
            </g>
          ))}
          {[1, 2, 3, 4, 5, 6].map((num, idx) => (
            <text
              key={num}
              x={50 + idx * 40}
              y="65"
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill="#1E3A8A"
              fontFamily={MATH_FONT}
            >
              {num}
            </text>
          ))}
          <text x="150" y="114" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>
            6 equal pieces · 4 minutes per cut
          </text>
        </svg>
      )}

      {id === 'paperB_paths' && (
        <svg viewBox="0 0 260 165" className="h-auto w-full max-w-[260px]" role="img" aria-label="3 by 2 grid from (0,0) at bottom-left to (3,2) at top-right">
          {[0, 1, 2, 3].map((i) => (
            <line key={`v-${i}`} x1={48 + i * 54} y1={34} x2={48 + i * 54} y2={130} stroke="#334155" strokeWidth="1.6" />
          ))}
          {[0, 1, 2].map((j) => (
            <line key={`h-${j}`} x1={48} y1={34 + j * 48} x2={210} y2={34 + j * 48} stroke="#334155" strokeWidth="1.6" />
          ))}
          <circle cx="48" cy="130" r="5" fill="#1D4ED8" />
          <text x="14" y="146" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>Start (0, 0)</text>
          <circle cx="210" cy="34" r="5" fill="#0F172A" />
          <text x="180" y="23" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>End (3, 2)</text>
          <text x="129" y="156" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Moves allowed: Right (→) or Up (↑)</text>
        </svg>
      )}

      {id === 'paperB_plus_shape' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Symmetrical cross formed from 5 identical squares with total area 125 square cm">
          {/* 5 squares of 44×44 centered at (120, 86) */}
          <path
            d="M 98 20 L 142 20 L 142 64 L 186 64 L 186 108 L 142 108 L 142 152 L 98 152 L 98 108 L 54 108 L 54 64 L 98 64 Z"
            fill="#EFF6FF"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner dashed seams */}
          <line x1="98" y1="64" x2="142" y2="64" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="98" y1="108" x2="142" y2="108" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="98" y1="64" x2="98" y2="108" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="142" y1="64" x2="142" y2="108" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="120" y="90" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>
            5 squares
          </text>
          <text x="120" y="176" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            Total Area = 125 cm²
          </text>
        </svg>
      )}

      {id === 'paperB_nested_squares' && (
        <svg viewBox="0 0 250 185" className="h-auto w-full max-w-[250px]" role="img" aria-label="14 cm by 14 cm square with centered 8 cm by 8 cm square hole cut out">
          {/* Outer 14×14 -> 126px (9px/cm) centered at (125, 86) */}
          <rect x="62" y="23" width="126" height="126" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          {/* Inner 8×8 hole -> 72px centered at (125, 86) */}
          <rect x="89" y="50" width="72" height="72" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="125" y="90" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>
            8 × 8 hole
          </text>
          <text x="125" y="168" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            14 cm
          </text>
          <text x="39" y="90" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            14 cm
          </text>
        </svg>
      )}

      {id === 'paperB_u_cut_both' && (
        <svg viewBox="0 0 300 185" className="h-auto w-full max-w-[300px]" role="img" aria-label="16 cm by 10 cm rectangle with a 4 by 3 notch cut from the top and a 2 by 4 notch cut from the bottom">
          {/* Outer 16×10 (scale 12px/cm -> 192×120), x=[54..246], y=[34..154] */}
          {/* Top notch: width 4 (48px) [102..150], depth 3 (36px) y=[34..70] */}
          {/* Bottom notch: width 2 (24px) [186..210], depth 4 (48px) y=[106..154] */}
          <path
            d="M 54 34 L 102 34 L 102 70 L 150 70 L 150 34 L 246 34 L 246 154 L 210 154 L 210 106 L 186 106 L 186 154 L 54 154 Z"
            fill="#EFF6FF"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="102" y1="34" x2="150" y2="34" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="186" y1="154" x2="210" y2="154" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="150" y="174" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            16 cm
          </text>
          <text x="30" y="98" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            10 cm
          </text>
          <text x="126" y="25" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontFamily={MATH_FONT}>
            4 cm
          </text>
          <text x="95" y="56" textAnchor="end" fontSize="11.5" fill="#1D4ED8" fontFamily={MATH_FONT}>
            3
          </text>
          <text x="198" y="144" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontFamily={MATH_FONT}>
            2
          </text>
          <text x="218" y="133" fontSize="11.5" fill="#1D4ED8" fontFamily={MATH_FONT}>
            4
          </text>
        </svg>
      )}

      {id === 'paperB_four_rects' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Four identical rectangles arranged around a central square hole forming an outer square of perimeter 56 cm">
          {/* Outer square 14×14 (10px/cm -> 140×140) at (50, 22). Each rect: 100×40. Inner hole: 60×60 at (90, 62) */}
          <rect x="50" y="22" width="100" height="40" fill="#DBEAFE" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="150" y="22" width="40" height="100" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="90" y="122" width="100" height="40" fill="#DBEAFE" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="50" y="62" width="40" height="100" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="90" y="62" width="60" height="60" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="120" y="96" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>
            36 cm²
          </text>
          <text x="120" y="181" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>
            Outer Perimeter = 56 cm
          </text>
        </svg>
      )}

      {id === 'paperB_staircase_5' && (
        <svg viewBox="0 0 260 180" className="h-auto w-full max-w-[260px]" role="img" aria-label="5-step staircase built from 3 cm by 3 cm squares with column heights 1, 2, 3, 4, and 5">
          {/* Each square 26×26, base at y=150, start x=65 */}
          {[1, 2, 3, 4, 5].map((h, col) =>
            Array.from({ length: h }).map((_, row) => (
              <rect
                key={`${col}-${row}`}
                x={65 + col * 26}
                y={150 - (row + 1) * 26}
                width={26}
                height={26}
                fill={col % 2 === 0 ? '#DBEAFE' : '#EFF6FF'}
                stroke="#0F172A"
                strokeWidth="1.5"
              />
            ))
          )}
          <text x="78" y="118" textAnchor="middle" fontSize="10.5" fill="#1E3A8A" fontFamily={MATH_FONT}>3</text>
          <text x="211" y="88" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>5 rows</text>
          <text x="130" y="170" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>
            Each small square: 3 cm × 3 cm
          </text>
        </svg>
      )}

      {id === 'paperB_right_angle_split' && (
        <svg viewBox="0 0 280 165" className="h-auto w-full max-w-[280px]" role="img" aria-label="Straight line with four adjacent angles measuring 38 degrees, 90 degrees, and two equal unknown angles">
          {/* Baseline */}
          <line x1="28" y1="128" x2="252" y2="128" stroke="#0F172A" strokeWidth="2" />
          {/* Rays from (140, 128), length 92 */}
          <line x1="140" y1="128" x2="67.5" y2="71.3" stroke="#1E3A8A" strokeWidth="1.8" />
          <line x1="140" y1="128" x2="196.7" y2="55.5" stroke="#1E3A8A" strokeWidth="1.8" />
          <line x1="140" y1="128" x2="222.7" y2="87.7" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="140" cy="128" r="3.5" fill="#0F172A" />
          {/* Right angle square at 142° to 52° */}
          <polyline points="130.5,120.6 137.9,111.2 147.4,118.5" fill="none" stroke="#0F172A" strokeWidth="1.4" />
          {/* 38° arc */}
          <path d="M 98 128 A 42 42 0 0 1 106.9 102.1" fill="none" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Two equal unknown arcs */}
          <path d="M 164.6 96.5 A 40 40 0 0 1 175.9 110.5" fill="none" stroke="#B91C1C" strokeWidth="1.6" />
          <path d="M 183.1 106.9 A 48 48 0 0 1 188 128" fill="none" stroke="#B91C1C" strokeWidth="1.6" />
          <text x="80" y="114" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>38°</text>
          <text x="142" y="96" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>90°</text>
          <text x="193" y="97" fontSize="12" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>?°</text>
          <text x="205" y="121" fontSize="12" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>?°</text>
          <text x="140" y="152" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Straight line (180°) · two equal marked angles
          </text>
        </svg>
      )}

      {id === 'paperB_cube_4x4_cutout' && (
        <IsoVoxelCube
          size={4}
          label="4 by 4 by 4 cube with a 2 by 2 by 2 corner block and 3 additional edge cubes removed"
          isPresent={(x, y, z) => {
            if (z >= 2 && x >= 2 && y >= 2) return false;
            if (x === 3 && y === 3 && z === 1) return false;
            if (x === 1 && y === 3 && z === 3) return false;
            if (x === 3 && y === 1 && z === 3) return false;
            return true;
          }}
        />
      )}

      {id === 'paperB_cube_4x4_tunnels' && (
        <IsoVoxelCube
          size={4}
          label="4 by 4 by 4 cube pierced by three mutually perpendicular 2 by 2 central tunnels"
          isPresent={(x, y, z) => {
            if (x >= 1 && x <= 2 && y >= 1 && y <= 2) return false;
            if (x >= 1 && x <= 2 && z >= 1 && z <= 2) return false;
            if (y >= 1 && y <= 2 && z >= 1 && z <= 2) return false;
            return true;
          }}
          caption="4 × 4 × 4 cube with three 2 × 2 central tunnels"
        />
      )}

      {id === 'paperB_painted_cube_4x4' && (
        <IsoVoxelCube
          size={4}
          label="4 by 4 by 4 painted cube highlighting edge cubes with exactly 2 painted faces"
          isPresent={() => true}
          voxelColors={(x, y, z) => {
            const faces =
              (x === 0 || x === 3 ? 1 : 0) +
              (y === 0 || y === 3 ? 1 : 0) +
              (z === 0 || z === 3 ? 1 : 0);
            if (faces === 2) return ['#BFDBFE', '#60A5FA', '#3B82F6'];
            return ['#F8FAFC', '#E2E8F0', '#CBD5E1'];
          }}
          caption="4 × 4 × 4 painted cube (shaded: 2 painted faces)"
        />
      )}

      {id === 'paperB_grid_4x3' && (
        <svg viewBox="0 0 290 185" className="h-auto w-full max-w-[290px]" role="img" aria-label="4 by 3 lattice grid from (0,0) to (4,3)">
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`v-${i}`} x1={48 + i * 48} y1={28} x2={48 + i * 48} y2={142} stroke="#334155" strokeWidth="1.6" />
          ))}
          {[0, 1, 2, 3].map((j) => (
            <line key={`h-${j}`} x1={48} y1={28 + j * 38} x2={240} y2={28 + j * 38} stroke="#334155" strokeWidth="1.6" />
          ))}
          <circle cx="48" cy="142" r="5" fill="#1D4ED8" />
          <text x="14" y="159" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>Start (0, 0)</text>
          <circle cx="240" cy="28" r="5" fill="#0F172A" />
          <text x="208" y="18" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>End (4, 3)</text>
          <text x="145" y="176" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Steps: 1 right or 1 up
          </text>
        </svg>
      )}

      {id === 'paperB_grid_avoid_two' && (
        <svg viewBox="0 0 290 185" className="h-auto w-full max-w-[290px]" role="img" aria-label="4 by 3 lattice grid from (0,0) to (4,3) avoiding blocked points (1,1) and (3,2)">
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`v-${i}`} x1={48 + i * 48} y1={28} x2={48 + i * 48} y2={142} stroke="#334155" strokeWidth="1.6" />
          ))}
          {[0, 1, 2, 3].map((j) => (
            <line key={`h-${j}`} x1={48} y1={28 + j * 38} x2={240} y2={28 + j * 38} stroke="#334155" strokeWidth="1.6" />
          ))}
          {/* Blocked (1,1) -> x=96, y=104; Blocked (3,2) -> x=192, y=66 */}
          {[
            { cx: 96, cy: 104, lbl: '(1, 1)' },
            { cx: 192, cy: 66, lbl: '(3, 2)' },
          ].map((b) => (
            <g key={b.lbl}>
              <circle cx={b.cx} cy={b.cy} r="8.5" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
              <line x1={b.cx - 4.5} y1={b.cy - 4.5} x2={b.cx + 4.5} y2={b.cy + 4.5} stroke="#B91C1C" strokeWidth="1.7" />
              <line x1={b.cx + 4.5} y1={b.cy - 4.5} x2={b.cx - 4.5} y2={b.cy + 4.5} stroke="#B91C1C" strokeWidth="1.7" />
              <text x={b.cx + 12} y={b.cy - 6} fontSize="10.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>{b.lbl}</text>
            </g>
          ))}
          <circle cx="48" cy="142" r="5" fill="#1D4ED8" />
          <text x="14" y="159" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>Start (0, 0)</text>
          <circle cx="240" cy="28" r="5" fill="#0F172A" />
          <text x="208" y="18" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>End (4, 3)</text>
          <text x="145" y="176" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Avoid (1, 1) and (3, 2)
          </text>
        </svg>
      )}

      {id === 'paperB_grid_pass_avoid' && (
        <svg viewBox="0 0 290 185" className="h-auto w-full max-w-[290px]" role="img" aria-label="4 by 3 lattice grid from (0,0) to (4,3) passing through (2,1) and avoiding (3,1)">
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`v-${i}`} x1={48 + i * 48} y1={28} x2={48 + i * 48} y2={142} stroke="#334155" strokeWidth="1.6" />
          ))}
          {[0, 1, 2, 3].map((j) => (
            <line key={`h-${j}`} x1={48} y1={28 + j * 38} x2={240} y2={28 + j * 38} stroke="#334155" strokeWidth="1.6" />
          ))}
          {/* Required (2,1) -> x=144, y=104 */}
          <circle cx="144" cy="104" r="7" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
          <text x="144" y="92" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>(2, 1)</text>
          {/* Blocked (3,1) -> x=192, y=104 */}
          <circle cx="192" cy="104" r="8.5" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
          <line x1="187.5" y1="99.5" x2="196.5" y2="108.5" stroke="#B91C1C" strokeWidth="1.7" />
          <line x1="196.5" y1="99.5" x2="187.5" y2="108.5" stroke="#B91C1C" strokeWidth="1.7" />
          <text x="204" y="97" fontSize="10.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>(3, 1)</text>
          <circle cx="48" cy="142" r="5" fill="#0F172A" />
          <text x="14" y="159" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>Start (0, 0)</text>
          <circle cx="240" cy="28" r="5" fill="#0F172A" />
          <text x="208" y="18" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>End (4, 3)</text>
          <text x="145" y="176" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Pass (2, 1) · avoid (3, 1)
          </text>
        </svg>
      )}

      {id === 'paperB_grid_squares_4x4' && (
        <svg viewBox="0 0 240 175" className="h-auto w-full max-w-[240px]" role="img" aria-label="4 by 4 grid of unit squares with one interior unit square shaded">
          <rect x="56" y="20" width="128" height="128" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          {[1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={56 + k * 32} y1="20" x2={56 + k * 32} y2="148" stroke="#334155" strokeWidth="1.4" />
              <line x1="56" y1={20 + k * 32} x2="184" y2={20 + k * 32} stroke="#334155" strokeWidth="1.4" />
            </g>
          ))}
          <rect x="88" y="52" width="32" height="32" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="120" y="167" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>
            4 × 4 grid (shaded unit square)
          </text>
        </svg>
      )}

      {id === 'paperB_triangle_ext_angle' && (
        <svg viewBox="0 0 280 170" className="h-auto w-full max-w-[280px]" role="img" aria-label="Triangle with interior angles 48 degrees and 67 degrees and base extended right showing unknown exterior angle">
          {/* True-scale: bottom-left (52,138), bottom-right (172,138), extended to (246,138), top (131.1,50.2) */}
          <line x1="172" y1="138" x2="250" y2="138" stroke="#0F172A" strokeWidth="2" />
          <polygon points="52,138 172,138 131.1,50.2" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* 48° arc at (52,138) */}
          <path d="M 80 138 A 28 28 0 0 0 70.7 117.2" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="89" y="129" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>48°</text>
          {/* 67° arc at top (131.1, 50.2) */}
          <path d="M 114.6 68.5 A 25 25 0 0 0 141.7 72.9" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="128" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>67°</text>
          {/* Exterior angle arc at (172,138) from ray to top (115°) to right (0°) */}
          <path d="M 159.3 110.8 A 30 30 0 0 1 202 138" fill="none" stroke="#B91C1C" strokeWidth="1.8" />
          <text x="200" y="116" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>?°</text>
          <text x="140" y="158" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Exterior angle along straight base
          </text>
        </svg>
      )}

      {id === 'paperB_parallel_zigzag' && (
        <svg viewBox="0 0 280 170" className="h-auto w-full max-w-[280px]" role="img" aria-label="Two parallel horizontal lines connected by a zigzag making 34 degrees at top and 42 degrees at bottom">
          {/* Parallel lines */}
          <line x1="28" y1="36" x2="252" y2="36" stroke="#0F172A" strokeWidth="2" />
          <line x1="28" y1="136" x2="252" y2="136" stroke="#0F172A" strokeWidth="2" />
          {/* Parallel chevrons */}
          <path d="M 224 31 L 231 36 L 224 41" fill="none" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M 224 131 L 231 136 L 224 141" fill="none" stroke="#0F172A" strokeWidth="1.5" />
          {/* Zigzag: top (93.9,36) -> mid (168,86) -> bottom (112.5,136) */}
          <polyline points="93.9,36 168,86 112.5,136" fill="none" stroke="#1E3A8A" strokeWidth="2.2" strokeLinejoin="round" />
          {/* 34° arc at (93.9, 36) */}
          <path d="M 129.9 36 A 36 36 0 0 1 123.7 56.1" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="148" y="54" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>34°</text>
          {/* 42° arc at (112.5, 136) */}
          <path d="M 148.5 136 A 36 36 0 0 0 139.3 111.9" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="160" y="128" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>42°</text>
          {/* Marked middle angle arc at (168, 86) pointing left-inside */}
          <path d="M 147.3 72.1 A 25 25 0 0 0 149.4 102.7" fill="none" stroke="#B91C1C" strokeWidth="1.8" />
          <text x="128" y="90" textAnchor="end" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>?°</text>
          <text x="140" y="159" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Top and bottom horizontal lines are parallel
          </text>
        </svg>
      )}

      {id === 'paperB_venn_2set' && (
        <svg viewBox="0 0 280 175" className="h-auto w-full max-w-[280px]" role="img" aria-label="Venn diagram with 45 total, left circle 28, right circle 23, overlap unknown, and 7 outside both circles">
          <rect x="20" y="22" width="240" height="132" rx="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
          <circle cx="112" cy="88" r="46" fill="#DBEAFE" fillOpacity="0.55" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="168" cy="88" r="46" fill="#BFDBFE" fillOpacity="0.55" stroke="#1D4ED8" strokeWidth="2" />
          <text x="90" y="92" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>28</text>
          <text x="190" y="92" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>23</text>
          <text x="140" y="93" textAnchor="middle" fontSize="14" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>?</text>
          <text x="242" y="143" textAnchor="end" fontSize="12" fill="#475569" fontFamily={MATH_FONT}>Outside: 7</text>
          <text x="140" y="15" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>Total = 45</text>
        </svg>
      )}

      {id === 'paperB_venn_only' && (
        <svg viewBox="0 0 280 175" className="h-auto w-full max-w-[280px]" role="img" aria-label="Venn diagram with 60 total, left circle 35, right circle 29, middle overlap 12, asking for shaded exclusive regions">
          <defs>
            <clipPath id="vennLeftOnly">
              <circle cx="112" cy="88" r="46" />
            </clipPath>
          </defs>
          <rect x="20" y="22" width="240" height="132" rx="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
          {/* Shade both circles blue, then punch overlap white */}
          <circle cx="112" cy="88" r="46" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="168" cy="88" r="46" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
          <circle cx="168" cy="88" r="46" fill="#FFFFFF" clipPath="url(#vennLeftOnly)" />
          {/* Re-stroke both outlines cleanly */}
          <circle cx="112" cy="88" r="46" fill="none" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="168" cy="88" r="46" fill="none" stroke="#1D4ED8" strokeWidth="2" />
          <text x="90" y="92" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>?</text>
          <text x="190" y="92" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>?</text>
          <text x="140" y="93" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A" fontFamily={MATH_FONT}>12</text>
          <text x="112" y="37" textAnchor="middle" fontSize="11.5" fill="#1E3A8A" fontFamily={MATH_FONT}>Left = 35</text>
          <text x="168" y="37" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontFamily={MATH_FONT}>Right = 29</text>
          <text x="140" y="15" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>Total = 60 (shaded = ?)</text>
        </svg>
      )}

      {id === 'paperB_venn_3set' && (
        <svg viewBox="0 0 290 195" className="h-auto w-full max-w-[290px]" role="img" aria-label="3-circle Venn diagram with total 50, circles of sizes 25, 22, 20, pairwise overlaps 10, 8, 9, and center overlap 4">
          <rect x="20" y="22" width="250" height="156" rx="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
          {/* Three symmetric overlapping circles */}
          <circle cx="145" cy="76" r="40" fill="#DBEAFE" fillOpacity="0.45" stroke="#1E3A8A" strokeWidth="1.8" />
          <circle cx="118" cy="122" r="40" fill="#BFDBFE" fillOpacity="0.45" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="172" cy="122" r="40" fill="#93C5FD" fillOpacity="0.45" stroke="#0F172A" strokeWidth="1.8" />
          {/* Center triple overlap */}
          <text x="145" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A" fontFamily={MATH_FONT}>4</text>
          {/* Circle totals */}
          <text x="145" y="54" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>25</text>
          <text x="98" y="135" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>22</text>
          <text x="192" y="135" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>20</text>
          {/* Outside marker */}
          <text x="255" y="167" textAnchor="end" fontSize="12" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>Outside: ?</text>
          <text x="145" y="15" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>
            Total = 50 · Pairwise overlaps: 10, 8, 9
          </text>
        </svg>
      )}

      {id === 'paperB_split_rect_perim' && (
        <svg viewBox="0 0 280 182" className="h-auto w-full max-w-[280px]" role="img" aria-label="Rectangle split into four smaller rectangles with perimeters 16 cm, 20 cm, 24 cm, and an unknown shaded bottom-right rectangle">
          <rect x="46" y="22" width="188" height="128" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <rect x="46" y="22" width="82" height="54" fill="#EFF6FF" stroke="#334155" strokeWidth="1.4" />
          <rect x="128" y="22" width="106" height="54" fill="#FFFFFF" stroke="#334155" strokeWidth="1.4" />
          <rect x="46" y="76" width="82" height="74" fill="#FFFFFF" stroke="#334155" strokeWidth="1.4" />
          <rect x="128" y="76" width="106" height="74" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="87" y="54" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>16 cm</text>
          <text x="181" y="54" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>20 cm</text>
          <text x="87" y="118" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>24 cm</text>
          <text x="181" y="118" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>? cm</text>
          <rect x="46" y="22" width="188" height="128" fill="none" stroke="#0F172A" strokeWidth="2" />
          <text x="140" y="170" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Perimeters of the 4 smaller rectangles
          </text>
        </svg>
      )}

      {id === 'paperB_rotated_square' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Outer 12 cm square with midpoints joined to form a tilted middle square, and its midpoints joined to form a shaded inner square">
          <rect x="56" y="22" width="128" height="128" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <polygon points="120,22 184,86 120,150 56,86" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="88" y="54" width="64" height="64" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Outer and middle edge midpoints */}
          {[
            [120, 22], [184, 86], [120, 150], [56, 86],
            [88, 54], [152, 54], [152, 118], [88, 118],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.8" fill="#0F172A" />
          ))}
          <text x="120" y="91" textAnchor="middle" fontSize="15" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>?</text>
          <text x="120" y="14" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>12 cm</text>
          <text x="120" y="172" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Midpoints joined twice (find shaded area)
          </text>
        </svg>
      )}

      {id === 'paperB_bowtie_angles' && (
        <svg viewBox="0 0 280 190" className="h-auto w-full max-w-[280px]" role="img" aria-label="Two crossing straight segments forming an upper triangle with angles 46 and 62 degrees and a lower triangle with angle 58 degrees and an unknown marked angle">
          {/* Exact true-scale coordinates: O(140,96), A(92.3,30.3), B(178.9,42.5), C(100.4,150.5), D(183.9,156.4) */}
          <polygon points="140,96 92.3,30.3 178.9,42.5" fill="#EFF6FF" stroke="none" />
          <polygon points="140,96 100.4,150.5 183.9,156.4" fill="#DBEAFE" fillOpacity="0.65" stroke="none" />
          {/* Top and bottom triangle sides */}
          <line x1="92.3" y1="30.3" x2="178.9" y2="42.5" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="100.4" y1="150.5" x2="183.9" y2="156.4" stroke="#0F172A" strokeWidth="1.9" />
          {/* Crossing straight segments */}
          <line x1="92.3" y1="30.3" x2="183.9" y2="156.4" stroke="#0F172A" strokeWidth="2.1" />
          <line x1="178.9" y1="42.5" x2="100.4" y2="150.5" stroke="#0F172A" strokeWidth="2.1" />
          {/* Vertical angle arcs at O */}
          <path d="M 129.4 81.4 A 18 18 0 0 1 150.6 81.4" fill="none" stroke="#64748B" strokeWidth="1.3" />
          <path d="M 129.4 110.6 A 18 18 0 0 0 150.6 110.6" fill="none" stroke="#64748B" strokeWidth="1.3" />
          <circle cx="140" cy="96" r="2.8" fill="#0F172A" />
          {/* 46° at top-left */}
          <path d="M 105.2 48.1 A 22 22 0 0 0 114.1 33.4" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="122" y="55" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>46°</text>
          {/* 62° at top-right */}
          <path d="M 157.1 39.4 A 22 22 0 0 0 166 60.3" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="150" y="61" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>62°</text>
          {/* 58° at bottom-left */}
          <path d="M 113.3 132.7 A 22 22 0 0 1 122.3 152.1" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="129" y="138" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>58°</text>
          {/* Unknown ?° at bottom-right */}
          <path d="M 162 154.8 A 22 22 0 0 1 171 138.6" fill="none" stroke="#B91C1C" strokeWidth="1.8" />
          <text x="155" y="140" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>?°</text>
          <text x="140" y="179" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Two straight segments cross at the center
          </text>
        </svg>
      )}

      {id === 'paperB_grid_4x4_diag' && (
        <svg viewBox="0 0 260 195" className="h-auto w-full max-w-[260px]" role="img" aria-label="4 by 4 grid from (0,0) to (4,4) with dashed diagonal line and upper-left region shaded as forbidden">
          {/* Allowed lower-right half */}
          <polygon points="66,152 194,152 194,24" fill="#EFF6FF" />
          {/* Forbidden upper-left half above diagonal */}
          <polygon points="66,152 66,24 194,24" fill="#FEE2E2" fillOpacity="0.6" />
          {/* Grid lines */}
          <rect x="66" y="24" width="128" height="128" fill="none" stroke="#0F172A" strokeWidth="1.9" />
          {[1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={66 + k * 32} y1="24" x2={66 + k * 32} y2="152" stroke="#334155" strokeWidth="1.3" />
              <line x1="66" y1={24 + k * 32} x2="194" y2={24 + k * 32} stroke="#334155" strokeWidth="1.3" />
            </g>
          ))}
          {/* Dashed main diagonal */}
          <line x1="66" y1="152" x2="194" y2="24" stroke="#B91C1C" strokeWidth="2.1" strokeDasharray="6 4" />
          {/* Label inside forbidden region */}
          <text x="106" y="54" textAnchor="middle" fontSize="11" fontWeight="600" fill="#B91C1C" stroke="#FEE2E2" strokeWidth="3" paintOrder="stroke" fontFamily={MATH_FONT}>
            Above
          </text>
          {/* Start and end markers */}
          <circle cx="66" cy="152" r="4.8" fill="#1E3A8A" />
          <text x="12" y="166" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>Start (0, 0)</text>
          <circle cx="194" cy="24" r="4.8" fill="#0F172A" />
          <text x="172" y="15" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>End (4, 4)</text>
          <text x="130" y="184" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Stay on or below the dashed diagonal
          </text>
        </svg>
      )}

      {/* ---------- PAPER C ---------- */}

      {id === 'paperC_shaded_square' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Square ABCD with midpoints M on CD and N on BC and shaded triangle AMN">
          <rect x="55" y="25" width="130" height="130" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <polygon points="55,155 120,25 185,90" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.8" />
          <circle cx="120" cy="25" r="3" fill="#0F172A" />
          <circle cx="185" cy="90" r="3" fill="#0F172A" />
          <text x="41" y="164" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="191" y="164" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="191" y="28" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="41" y="28" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="115" y="17" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">M</text>
          <text x="193" y="94" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">N</text>
          <text x="120" y="177" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Side = 10 cm (M, N midpoints)</text>
        </svg>
      )}

      {id === 'paperC_angle_lines' && (
        <svg viewBox="0 0 280 165" className="h-auto w-full max-w-[280px]" role="img" aria-label="Two parallel lines crossed by a transversal with same-side interior angles">
          <line x1="30" y1="50" x2="250" y2="50" stroke="#0F172A" strokeWidth="2" />
          <line x1="30" y1="118" x2="250" y2="118" stroke="#0F172A" strokeWidth="2" />
          <path d="M 222 45 L 228 50 L 222 55" fill="none" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M 222 113 L 228 118 L 222 123" fill="none" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="168" y1="18" x2="116" y2="152" stroke="#1E3A8A" strokeWidth="2" />
          <path d="M 132 50 A 22 22 0 0 0 147 71" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M 111 118 A 22 22 0 0 1 136 97" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="68" y="71" fontSize="12.5" fill="#1E3A8A" fontFamily={MATH_FONT}>(2x + 15)°</text>
          <text x="58" y="106" fontSize="12.5" fill="#1E3A8A" fontFamily={MATH_FONT}>(3x − 25)°</text>
        </svg>
      )}

      {id === 'paperC_rect_percent' && (
        <svg viewBox="0 0 300 165" className="h-auto w-full max-w-[300px]" role="img" aria-label="Original rectangle dashed compared with new rectangle having length +20% and width -20%">
          {/* Original 150×90 at (50, 32) */}
          <rect x="50" y="32" width="150" height="90" fill="none" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          {/* New 180×72 at (50, 50) */}
          <rect x="50" y="50" width="180" height="72" fill="#EFF6FF" fillOpacity="0.85" stroke="#1D4ED8" strokeWidth="2" />
          <text x="140" y="92" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>
            New Area = ?
          </text>
          <text x="140" y="141" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontFamily={MATH_FONT}>
            Length: +20%
          </text>
          <text x="27" y="80" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            100%
          </text>
          <text x="255" y="88" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontFamily={MATH_FONT}>
            −20%
          </text>
          <text x="125" y="23" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Original (dashed)
          </text>
        </svg>
      )}

      {id === 'paperC_isosceles_chain' && (
        <svg viewBox="0 0 248 190" className="h-auto w-full max-w-[248px]" role="img" aria-label="Isosceles triangle ABC with AB equal to AC and point D on AC such that BC equals BD equals AD">
          {/* Exact true-scale coordinates: A(124, 32.4), B(83.2, 158), C(164.8, 158), D(149.2, 110.1) */}
          <polygon points="124,32.4 83.2,158 164.8,158" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="83.2" y1="158" x2="149.2" y2="110.1" stroke="#1E3A8A" strokeWidth="2" />
          {/* Single red ticks on AD, BD, BC */}
          {/* AD midpoint (136.6, 71.25), normal ≈ (0.951, -0.309) */}
          <line x1="131.8" y1="72.8" x2="141.4" y2="69.7" stroke="#B91C1C" strokeWidth="1.9" />
          {/* BD midpoint (116.2, 134.05), normal ≈ (-0.588, -0.809) */}
          <line x1="113.3" y1="130.0" x2="119.1" y2="138.1" stroke="#B91C1C" strokeWidth="1.9" />
          {/* BC midpoint (124, 158) */}
          <line x1="124" y1="153" x2="124" y2="163" stroke="#B91C1C" strokeWidth="1.9" />
          {/* Angle arc at A */}
          <path d="M 117.2 53.3 A 22 22 0 0 0 130.8 53.3" fill="none" stroke="#B91C1C" strokeWidth="1.6" />
          <text x="124" y="67" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>?</text>
          <circle cx="149.2" cy="110.1" r="2.8" fill="#1E3A8A" />
          <text x="124" y="24" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="72" y="165" textAnchor="end" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="174" y="165" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="158" y="112" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="124" y="180" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>AB = AC · BC = BD = AD</text>
        </svg>
      )}

      {id === 'paperC_semicircle_composite' && (
        <svg viewBox="0 0 240 185" className="h-auto w-full max-w-[240px]" role="img" aria-label="Square of side 14 cm with two inward semicircles on the left and right sides and the region outside both semicircles shaded">
          <rect x="56" y="22" width="128" height="128" fill="#BFDBFE" stroke="#0F172A" strokeWidth="2" />
          {/* Left semicircle bulging inward right */}
          <path d="M 56 22 A 64 64 0 0 1 56 150 Z" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.8" />
          {/* Right semicircle bulging inward left */}
          <path d="M 184 22 A 64 64 0 0 0 184 150 Z" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.8" />
          <rect x="56" y="22" width="128" height="128" fill="none" stroke="#0F172A" strokeWidth="2" />
          <text x="120" y="15" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
          <text x="120" y="171" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Shaded region outside 2 semicircles</text>
        </svg>
      )}

      {id === 'paperC_leaf_square' && (
        <svg viewBox="0 0 240 185" className="h-auto w-full max-w-[240px]" role="img" aria-label="Square of side 14 cm with two overlapping quarter-circles centered at opposite corners creating a shaded lens">
          <defs>
            <clipPath id="paperCLeafClip">
              <circle cx="56" cy="150" r="128" />
            </clipPath>
          </defs>
          <rect x="56" y="22" width="128" height="128" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          {/* Shaded overlap lens */}
          <circle cx="184" cy="22" r="128" fill="#93C5FD" clipPath="url(#paperCLeafClip)" />
          {/* Quarter-circle boundary arcs */}
          <path d="M 56 22 A 128 128 0 0 1 184 150" fill="none" stroke="#1E3A8A" strokeWidth="1.9" />
          <path d="M 56 22 A 128 128 0 0 0 184 150" fill="none" stroke="#1E3A8A" strokeWidth="1.9" />
          <rect x="56" y="22" width="128" height="128" fill="none" stroke="#0F172A" strokeWidth="2" />
          <text x="120" y="15" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
          <text x="120" y="171" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Two quarter circles of radius 14 cm</text>
        </svg>
      )}

      {id === 'paperC_semicircle_perim' && (
        <svg viewBox="0 0 280 185" className="h-auto w-full max-w-[280px]" role="img" aria-label="Shaded arbelos bounded above by a semicircle of diameter 28 cm and below by two semicircles of diameter 14 cm each">
          {/* Outer semicircle r=114, inner two semicircles r=57 */}
          <path
            d="M 26 128 A 114 114 0 0 1 254 128 A 57 57 0 0 0 140 128 A 57 57 0 0 0 26 128 Z"
            fill="#BFDBFE"
            stroke="#1E3A8A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="26" y1="128" x2="254" y2="128" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 4" />
          <circle cx="140" cy="128" r="2.6" fill="#0F172A" />
          <text x="83" y="144" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
          <text x="197" y="144" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
          <path d="M 26 154 L 254 154" stroke="#334155" strokeWidth="1.2" />
          <line x1="26" y1="149" x2="26" y2="159" stroke="#334155" strokeWidth="1.2" />
          <line x1="254" y1="149" x2="254" y2="159" stroke="#334155" strokeWidth="1.2" />
          <text x="140" y="170" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>28 cm</text>
        </svg>
      )}

      {id === 'paperC_inscribed_circle' && (
        <svg viewBox="0 0 240 185" className="h-auto w-full max-w-[240px]" role="img" aria-label="Circle inscribed inside a 14 cm square with a smaller square inscribed inside the circle and the region between circle and inner square shaded">
          <rect x="56" y="22" width="128" height="128" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="120" cy="86" r="64" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="1.9" />
          <polygon points="120,22 184,86 120,150 56,86" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.9" strokeLinejoin="round" />
          <text x="120" y="15" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
          <text x="120" y="171" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Shaded region inside circle only</text>
        </svg>
      )}

      {id === 'paperC_quad_area_ratio' && (
        <svg viewBox="0 0 280 180" className="h-auto w-full max-w-[280px]" role="img" aria-label="Convex quadrilateral ABCD with diagonals intersecting at E and triangle areas 18, 24, 36, and unknown shaded ADE">
          {/* Exact true-scale ratio coordinates: E(136,78), A(76,108), B(112,34), C(216,38), D(172,144) */}
          <polygon points="76,108 112,34 216,38 172,144" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="76,108 172,144 136,78" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.2" />
          <line x1="76" y1="108" x2="216" y2="38" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="112" y1="34" x2="172" y2="144" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="136" cy="78" r="2.6" fill="#0F172A" />
          <text x="64" y="114" textAnchor="end" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="108" y="27" textAnchor="end" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="223" y="39" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="177" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="136" y="68" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="107" y="79" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>18</text>
          <text x="157" y="54" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>24</text>
          <text x="173" y="92" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>36</text>
          <text x="128" y="116" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>?</text>
          <text x="140" y="172" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>Areas in cm² (not to scale)</text>
        </svg>
      )}

      {id === 'paperC_extended_triangle' && (
        <svg viewBox="0 0 280 198" className="h-auto w-full max-w-[280px]" role="img" aria-label="Triangle ABC with each side doubled outward to points D, E, and F forming outer triangle DEF">
          {/* Exact coordinates: A(148,72), B(110,120), C(174,120), D(72,168), E(238,120), F(122,24) */}
          <polygon points="72,168 238,120 122,24" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.9" strokeLinejoin="round" />
          <polygon points="148,72 110,120 174,120" fill="#93C5FD" stroke="#0F172A" strokeWidth="1.9" strokeLinejoin="round" />
          {/* Extended segments */}
          <line x1="110" y1="120" x2="72" y2="168" stroke="#0F172A" strokeWidth="1.7" />
          <line x1="174" y1="120" x2="238" y2="120" stroke="#0F172A" strokeWidth="1.7" />
          <line x1="148" y1="72" x2="122" y2="24" stroke="#0F172A" strokeWidth="1.7" />
          {/* Equal-length tick marks */}
          <line x1="138" y1="116" x2="138" y2="124" stroke="#B91C1C" strokeWidth="1.6" />
          <line x1="144" y1="116" x2="144" y2="124" stroke="#B91C1C" strokeWidth="1.6" />
          <line x1="203" y1="116" x2="203" y2="124" stroke="#B91C1C" strokeWidth="1.6" />
          <line x1="209" y1="116" x2="209" y2="124" stroke="#B91C1C" strokeWidth="1.6" />
          <text x="145" y="108" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A" fontFamily={MATH_FONT}>36</text>
          <text x="155" y="69" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="99" y="119" textAnchor="end" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="176" y="134" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="64" y="177" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="245" y="124" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="122" y="17" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">F</text>
          <text x="150" y="189" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>BD = AB · CE = BC · AF = CA</text>
        </svg>
      )}

      {id === 'paperC_magic_square' && (
        <svg viewBox="0 0 220 180" className="h-auto w-full max-w-[220px]" role="img" aria-label="3 by 3 magic square with top-left 13, top-right 11, center 10, and bottom-middle x">
          <rect x="44" y="18" width="132" height="132" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          {/* Highlight bottom-middle cell for x */}
          <rect x="88" y="106" width="44" height="44" fill="#EFF6FF" />
          {[1, 2].map((k) => (
            <g key={k}>
              <line x1={44 + k * 44} y1="18" x2={44 + k * 44} y2="150" stroke="#334155" strokeWidth="1.6" />
              <line x1="44" y1={18 + k * 44} x2="176" y2={18 + k * 44} stroke="#334155" strokeWidth="1.6" />
            </g>
          ))}
          <text x="66" y="46" textAnchor="middle" fontSize="16" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>13</text>
          <text x="154" y="46" textAnchor="middle" fontSize="16" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>11</text>
          <text x="110" y="90" textAnchor="middle" fontSize="16" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>10</text>
          <text x="110" y="134" textAnchor="middle" fontSize="18" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">x</text>
          <text x="110" y="170" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>3 × 3 magic square</text>
        </svg>
      )}

      {id === 'paperC_rect_points' && (
        <svg viewBox="0 0 280 175" className="h-auto w-full max-w-[280px]" role="img" aria-label="Rectangle with 10 marked points: 3 on top, 3 on bottom, 2 on left, and 2 on right, none at corners">
          <rect x="46" y="30" width="188" height="108" fill="#EFF6FF" fillOpacity="0.45" stroke="#0F172A" strokeWidth="2" />
          {/* Sample faint triangle */}
          <polygon points="93,30 234,66 140,138" fill="#BFDBFE" fillOpacity="0.35" stroke="#1D4ED8" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Top 3 points */}
          {[93, 140, 187].map((cx) => (
            <circle key={`t${cx}`} cx={cx} cy="30" r="4.8" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.2" />
          ))}
          {/* Bottom 3 points */}
          {[93, 140, 187].map((cx) => (
            <circle key={`b${cx}`} cx={cx} cy="138" r="4.8" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.2" />
          ))}
          {/* Left 2 points */}
          {[66, 102].map((cy) => (
            <circle key={`l${cy}`} cx="46" cy={cy} r="4.8" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.2" />
          ))}
          {/* Right 2 points */}
          {[66, 102].map((cy) => (
            <circle key={`r${cy}`} cx="234" cy={cy} r="4.8" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.2" />
          ))}
          <text x="140" y="18" textAnchor="middle" fontSize="11.5" fill="#475569" fontFamily={MATH_FONT}>3 points</text>
          <text x="140" y="156" textAnchor="middle" fontSize="11.5" fill="#475569" fontFamily={MATH_FONT}>3 points</text>
          <text x="26" y="88" textAnchor="middle" fontSize="11.5" fill="#475569" fontFamily={MATH_FONT}>2</text>
          <text x="254" y="88" textAnchor="middle" fontSize="11.5" fill="#475569" fontFamily={MATH_FONT}>2</text>
          <text x="140" y="171" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>10 points on sides (corners excluded)</text>
        </svg>
      )}

      {id === 'paperC_grid_3x3_tri' && (
        <svg viewBox="0 0 240 175" className="h-auto w-full max-w-[240px]" role="img" aria-label="3 by 3 grid of 9 dots showing one sample triangle">
          {/* Light grid guides */}
          {[74, 120, 166].map((x) => (
            <line key={`vx${x}`} x1={x} y1="30" x2={x} y2="122" stroke="#E2E8F0" strokeWidth="1.2" />
          ))}
          {[30, 76, 122].map((y) => (
            <line key={`hy${y}`} x1="74" y1={y} x2="166" y2={y} stroke="#E2E8F0" strokeWidth="1.2" />
          ))}
          {/* Sample triangle */}
          <polygon points="74,30 166,76 120,122" fill="#BFDBFE" fillOpacity="0.45" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* 9 dots */}
          {[74, 120, 166].map((x) =>
            [30, 76, 122].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="4.8" fill="#0F172A" />
            ))
          )}
          <text x="120" y="156" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>3 × 3 dot grid (9 dots)</text>
        </svg>
      )}

      {/* ---------- PAPER D ---------- */}

      {id === 'paperD_chord_circle' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Circle centered at O with radius sqrt(85) and two perpendicular chords AB and CD intersecting at P with AP = 3, PB = 15, CP = 5">
          {/* O(120,90), R=66 (math sqrt(85)); P(77,104.3), A(55.6,104.3), B(184.4,104.3), C(77,140.1), D(77,39.9) */}
          <circle cx="120" cy="90" r="66" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <line x1="55.6" y1="104.3" x2="184.4" y2="104.3" stroke="#1E3A8A" strokeWidth="1.9" />
          <line x1="77" y1="39.9" x2="77" y2="140.1" stroke="#1E3A8A" strokeWidth="1.9" />
          <line x1="120" y1="90" x2="77" y2="104.3" stroke="#B91C1C" strokeWidth="1.7" strokeDasharray="4 3" />
          <polyline points="77,95 86,95 86,104.3" fill="none" stroke="#0F172A" strokeWidth="1.2" />
          <circle cx="120" cy="90" r="3" fill="#0F172A" />
          <circle cx="77" cy="104.3" r="2.8" fill="#B91C1C" />
          <text x="126" y="86" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="66" y="117" textAnchor="end" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          <text x="45" y="108" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="191" y="108" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="77" y="155" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="77" y="32" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="132" y="118" textAnchor="middle" fontSize="10.5" fill="#1E3A8A" fontFamily={MATH_FONT}>15</text>
          <text x="66" y="128" textAnchor="end" fontSize="10.5" fill="#1E3A8A" fontFamily={MATH_FONT}>5</text>
          <text x="65" y="99" textAnchor="middle" fontSize="10.5" fill="#1E3A8A" fontFamily={MATH_FONT}>3</text>
          <text x="120" y="179" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>r = √85 cm · AB ⊥ CD at P</text>
        </svg>
      )}

      {id === 'paperD_right_triangle' && (
        <svg viewBox="0 0 240 185" className="h-auto w-full max-w-[240px]" role="img" aria-label="Right triangle ABC with legs AB = 9 cm and BC = 12 cm containing two congruent tangent circles each touching hypotenuse AC and one leg">
          {/* True scale 9-12-15: B(52,140), A(52,41), C(184,140); r=23.6, C1(75.6,88.1), C2(113.3,116.4) */}
          <polygon points="52,41 52,140 184,140" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polyline points="52,128 64,128 64,140" fill="none" stroke="#0F172A" strokeWidth="1.3" />
          <circle cx="75.6" cy="88.1" r="23.6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.8" />
          <circle cx="113.3" cy="116.4" r="23.6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.8" />
          <circle cx="75.6" cy="88.1" r="2" fill="#1E3A8A" />
          <circle cx="113.3" cy="116.4" r="2" fill="#1E3A8A" />
          <text x="75.6" y="92" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">r</text>
          <text x="113.3" y="120" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">r</text>
          <text x="52" y="32" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="41" y="146" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="192" y="146" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="36" y="94" textAnchor="end" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>9</text>
          <text x="118" y="158" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>12</text>
          <text x="120" y="176" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Two congruent tangent circles</text>
        </svg>
      )}

      {id === 'paperD_dodecagon' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Regular polygon with 12 sides inscribed in a circle of center O and radius 2 cm with cyclic quadrilateral A1 A3 A6 A10 shaded">
          <circle cx="120" cy="86" r="64" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
          <polygon
            points={regularPolygonPoints(120, 86, 64, 12, -90)}
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="1.8"
          />
          {/* Shaded cyclic quadrilateral A1(120,22), A3(175.4,54), A6(152,141.4), A10(56,86) */}
          <polygon points="120,22 175.4,54 152,141.4 56,86" fill="#BFDBFE" fillOpacity="0.72" stroke="#1E3A8A" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="120" y1="86" x2="120" y2="22" stroke="#1D4ED8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="120" y1="86" x2="175.4" y2="54" stroke="#1D4ED8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="120" y1="86" x2="152" y2="141.4" stroke="#1D4ED8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="120" y1="86" x2="56" y2="86" stroke="#1D4ED8" strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="120" cy="86" r="2.8" fill="#0F172A" />
          <text x="120" y="15" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A₁</text>
          <text x="184" y="54" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A₃</text>
          <text x="159" y="153" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A₆</text>
          <text x="48" y="90" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A₁₀</text>
          <text x="112" y="100" textAnchor="end" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="120" y="179" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Regular 12 sides · radius R = 2 cm</text>
        </svg>
      )}

      {id === 'paperD_pentagon_square' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Square ABCD and regular pentagon CDEGF sharing side CD with segment BF drawn to form isosceles triangle BCF">
          {/* Square A(95,154), B(145,154), C(145,104), D(95,104); Pentagon E(79.6,56.5), G(120,27.1), F(160.5,56.5) */}
          <polygon points="95,104 145,104 160.5,56.5 120,27.1 79.6,56.5" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.9" strokeLinejoin="round" />
          <rect x="95" y="104" width="50" height="50" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.9" />
          <polygon points="145,154 145,104 160.5,56.5" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.7" strokeLinejoin="round" />
          <polyline points="137,104 137,112 145,112" fill="none" stroke="#0F172A" strokeWidth="1.2" />
          <path d="M 145 120 A 16 16 0 1 0 149.9 88.8" fill="none" stroke="#64748B" strokeWidth="1.2" />
          <text x="163" y="108" fontSize="11" fill="#475569" fontFamily={MATH_FONT}>162°</text>
          <path d="M 145 132 A 22 22 0 0 1 148.5 132.3" fill="none" stroke="#B91C1C" strokeWidth="2" />
          <text x="162" y="148" fontSize="11.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>?°</text>
          <text x="85" y="160" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="147" y="167" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="135" y="119" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="85" y="108" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="70" y="58" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="120" y="20" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">G</text>
          <text x="168" y="58" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">F</text>
          <text x="120" y="182" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Square + regular pentagon</text>
        </svg>
      )}

      {id === 'paperD_similarity_square' && (
        <svg viewBox="0 0 260 175" className="h-auto w-full max-w-[260px]" role="img" aria-label="Right triangle ABC with legs 6 cm and 8 cm and a square inscribed along hypotenuse AC">
          {/* True scale 6-8-10: A(34,138), B(103.1,45.8), C(226,138); square x1=80.7, y1=75.7, s=62.3 */}
          <polygon points="34,138 103.1,45.8 226,138" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <rect x="80.7" y="75.7" width="62.3" height="62.3" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.9" />
          {/* Right angle mark at B (angle rotated) */}
          <line x1="97.1" y1="53.8" x2="105.1" y2="59.8" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="111.1" y1="51.8" x2="105.1" y2="59.8" stroke="#0F172A" strokeWidth="1.2" />
          <text x="111.9" y="111" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>s × s</text>
          <text x="56" y="84" textAnchor="end" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>6</text>
          <text x="174" y="84" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>8</text>
          <text x="130" y="156" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569" fontFamily={MATH_FONT}>10</text>
          <text x="26" y="143" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="103" y="37" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="234" y="143" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="130" y="170" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Square inscribed on hypotenuse AC</text>
        </svg>
      )}

      {id === 'paperD_trapezoid_ratio' && (
        <svg viewBox="0 0 260 180" className="h-auto w-full max-w-[260px]" role="img" aria-label="Trapezoid ABCD with parallel bases AB = 6 cm and CD = 12 cm, diagonals crossing at E, midpoint M of BC, AM crossing BD at F, and quadrilateral EFMC shaded">
          {/* A(64,34), B(142,34), C(204,144), D(48,144), E(110.7,70.7), M(173,89), F(118.5,61.5) */}
          <polygon points="64,34 142,34 204,144 48,144" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="110.7,70.7 118.5,61.5 173,89 204,144" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="64" y1="34" x2="204" y2="144" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="142" y1="34" x2="48" y2="144" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="64" y1="34" x2="173" y2="89" stroke="#B91C1C" strokeWidth="1.6" />
          <path d="M 99 29 L 105 34 L 99 39" fill="none" stroke="#0F172A" strokeWidth="1.3" />
          <path d="M 122 139 L 128 144 L 122 149" fill="none" stroke="#0F172A" strokeWidth="1.3" />
          <circle cx="110.7" cy="70.7" r="2.6" fill="#0F172A" />
          <circle cx="118.5" cy="61.5" r="2.6" fill="#B91C1C" />
          <circle cx="173" cy="89" r="2.8" fill="#B91C1C" />
          <text x="103" y="23" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>6 cm</text>
          <text x="126" y="160" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>12 cm</text>
          <text x="55" y="34" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="150" y="34" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="211" y="148" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="40" y="148" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="104" y="85" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="120" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">F</text>
          <text x="182" y="91" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">M</text>
          <text x="130" y="174" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Shaded EFMC · M midpoint of BC</text>
        </svg>
      )}

      {id === 'paperD_circle_tangent_sector' && (
        <svg viewBox="0 0 250 185" className="h-auto w-full max-w-[250px]" role="img" aria-label="Circle centered at O of radius 12 cm with tangents PA and PB meeting at 60 degrees and an infinite chain of shrinking tangent circles inside the wedge">
          {/* O(96,94), R=48, P(192,94), A(120,52.4), B(120,135.6); c1(160,94,16), c2(181.3,94,5.3), c3(188.4,94,1.8) */}
          <path d="M 120 52.4 L 192 94 L 120 135.6 A 48 48 0 0 0 120 52.4 Z" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.4" />
          <circle cx="96" cy="94" r="48" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          {/* Infinite tangent circle chain */}
          <circle cx="160" cy="94" r="16" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.5" />
          <circle cx="181.3" cy="94" r="5.3" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.2" />
          <circle cx="188.4" cy="94" r="1.8" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1" />
          {/* Tangents and radii */}
          <line x1="192" y1="94" x2="120" y2="52.4" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="192" y1="94" x2="120" y2="135.6" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="96" y1="94" x2="120" y2="52.4" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="96" y1="94" x2="120" y2="135.6" stroke="#1D4ED8" strokeWidth="1.6" />
          <circle cx="96" cy="94" r="2.8" fill="#0F172A" />
          <text x="86" y="98" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="120" y="44" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="120" y="150" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="200" y="98" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          <text x="100" y="73" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>12</text>
          <text x="125" y="175" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>∠APB = 60° · infinite circle chain</text>
        </svg>
      )}

      {id === 'paperD_cylinder_prism_3d' && (
        <svg viewBox="0 0 240 192" className="h-auto w-full max-w-[240px]" role="img" aria-label="Hollow coaxial cylinder of outer radius 6 cm, inner hole radius 2 cm, and height 10 cm">
          <path d="M 56 48 L 56 146 A 64 20 0 0 0 184 146 L 184 48 Z" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M 56 146 A 64 20 0 0 1 184 146" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="98.7" y1="48" x2="98.7" y2="146" stroke="#1E3A8A" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="141.3" y1="48" x2="141.3" y2="146" stroke="#1E3A8A" strokeWidth="1.3" strokeDasharray="4 3" />
          <ellipse cx="120" cy="146" rx="21.3" ry="6.7" fill="none" stroke="#1E3A8A" strokeWidth="1.2" strokeDasharray="3 3" />
          <path
            d="M 184 48 A 64 20 0 1 0 56 48 A 64 20 0 1 0 184 48 Z M 141.3 48 A 21.3 6.7 0 1 0 98.7 48 A 21.3 6.7 0 1 0 141.3 48 Z"
            fill="#BFDBFE"
            fillRule="evenodd"
            stroke="#0F172A"
            strokeWidth="1.8"
          />
          <ellipse cx="120" cy="48" rx="21.3" ry="6.7" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.5" />
          <circle cx="120" cy="48" r="2.2" fill="#0F172A" />
          <line x1="120" y1="48" x2="141.3" y2="48" stroke="#B91C1C" strokeWidth="1.5" />
          <text x="131" y="42" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_FONT}>2</text>
          <line x1="120" y1="48" x2="66" y2="38" stroke="#1E3A8A" strokeWidth="1.5" />
          <text x="88" y="21" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>R = 6 cm · r = 2 cm</text>
          <line x1="196" y1="48" x2="196" y2="146" stroke="#334155" strokeWidth="1.3" />
          <line x1="191" y1="48" x2="201" y2="48" stroke="#334155" strokeWidth="1.3" />
          <line x1="191" y1="146" x2="201" y2="146" stroke="#334155" strokeWidth="1.3" />
          <text x="206" y="101" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>10 cm</text>
          <text x="120" y="182" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Coaxial hollow cylinder</text>
        </svg>
      )}

      {id === 'paperD_trig_right_tri' && (
        <svg viewBox="0 0 250 175" className="h-auto w-full max-w-[250px]" role="img" aria-label="Right triangle ABC with AB = 5, BC = 12, AC = 13, median BM to midpoint M of AC, altitude BH to AC, and angle theta = MBH">
          {/* True scale 5:12:13: B(48,136), A(48,76), C(192,136); M(120,106), H(69.3,84.9) */}
          <polygon points="48,76 48,136 192,136" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="48" y1="136" x2="120" y2="106" stroke="#1E3A8A" strokeWidth="1.6" />
          <line x1="48" y1="136" x2="69.3" y2="84.9" stroke="#B91C1C" strokeWidth="1.6" />
          <polyline points="48,125 59,125 59,136" fill="none" stroke="#0F172A" strokeWidth="1.2" />
          {/* Angle theta arc between BH and BM */}
          <path d="M 59.5 108.3 A 30 30 0 0 1 75.7 124.5" fill="none" stroke="#B91C1C" strokeWidth="1.6" />
          <text x="73" y="114" fontSize="11.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">θ</text>
          <circle cx="120" cy="106" r="2.4" fill="#1E3A8A" />
          <circle cx="69.3" cy="84.9" r="2.4" fill="#B91C1C" />
          <text x="34" y="109" textAnchor="end" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>5</text>
          <text x="120" y="153" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>12</text>
          <text x="48" y="66" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="36" y="143" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="200" y="142" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="74" y="75" fontSize="11.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">H</text>
          <text x="128" y="99" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">M</text>
          <text x="125" y="169" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>AC = 13 · BH ⊥ AC · AM = MC</text>
        </svg>
      )}

      {id === 'paperD_square_equilateral' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Square ABCD of side 4 cm with equilateral triangle BPC inside and DP extended to meet AB at Q, shading triangle APQ">
          {/* Square A(60,30), B(60,150), C(180,150), D(180,30); P(120,46.1); Q(60,62.2) */}
          <rect x="60" y="30" width="120" height="120" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <polygon points="60,30 120,46.1 60,62.2" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="60,150 120,46.1 180,150" fill="#EFF6FF" fillOpacity="0.65" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="180" y1="30" x2="60" y2="62.2" stroke="#B91C1C" strokeWidth="1.7" />
          <circle cx="120" cy="46.1" r="2.6" fill="#1E3A8A" />
          <circle cx="60" cy="62.2" r="2.6" fill="#B91C1C" />
          <text x="48" y="33" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="48" y="67" textAnchor="end" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">Q</text>
          <text x="48" y="156" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="190" y="156" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="190" y="33" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="120" y="39" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          <text x="120" y="166" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>4 cm</text>
          <text x="120" y="182" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Shaded △APQ · equilateral △BPC</text>
        </svg>
      )}

      {id === 'paperD_cube_ant_path' && (
        <svg viewBox="0 0 250 190" className="h-auto w-full max-w-[250px]" role="img" aria-label="Solid cube ABCDEFGH of edge 6 cm with N on edge EF (EN = 2 cm) and M on edge GC (GM = 4 cm, MC = 2 cm)">
          {/* Bottom: A(68,146), B(148,146), C(186,112), D(106,112); Top: E(68,66), F(148,66), G(186,32), H(106,32); N(94.7,66), M(186,85.3) */}
          <polygon points="68,66 148,66 186,32 106,32" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="68,66 148,66 148,146 68,146" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="148,66 186,32 186,112 148,146" fill="#DBEAFE" fillOpacity="0.55" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="106" y1="32" x2="106" y2="112" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="68" y1="146" x2="106" y2="112" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="106" y1="112" x2="186" y2="112" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
          <circle cx="94.7" cy="66" r="3.6" fill="#1E3A8A" />
          <circle cx="186" cy="85.3" r="3.8" fill="#B91C1C" />
          <text x="58" y="154" textAnchor="end" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="151" y="160" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="195" y="116" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="114" y="109" fontSize="11.5" fontWeight="600" fill="#475569" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="58" y="66" textAnchor="end" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="148" y="59" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">F</text>
          <text x="194" y="32" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">G</text>
          <text x="104" y="25" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">H</text>
          <text x="95" y="57" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">N</text>
          <text x="196" y="89" fontSize="12.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">M</text>
          <text x="125" y="180" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Edge = 6 cm · EN = 2 · MC = 2</text>
        </svg>
      )}

      {id === 'paperD_incenter_circle' && (
        <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[240px]" role="img" aria-label="Triangle ABC inscribed in a circle with incenter I, ray AI meeting BC at E and the circumcircle at D, AB = 7, AC = 9, and [DBC] = 2[IBC]">
          {/* Exact true-scale coordinates for sides AB=7, AC=9, BC=32/3: O(120,86), r=60, A(103.3,28.4), B(60.5,93.7), C(179.5,93.7), I(108.8,67.6), E(112.6,93.7), D(120,146) */}
          <circle cx="120" cy="86" r="60" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.9" />
          <polygon points="103.3,28.4 60.5,93.7 179.5,93.7" fill="#EFF6FF" fillOpacity="0.6" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="60.5" y1="93.7" x2="120" y2="146" stroke="#1E3A8A" strokeWidth="1.5" />
          <line x1="179.5" y1="93.7" x2="120" y2="146" stroke="#1E3A8A" strokeWidth="1.5" />
          <line x1="108.8" y1="67.6" x2="60.5" y2="93.7" stroke="#1D4ED8" strokeWidth="1.4" />
          <line x1="108.8" y1="67.6" x2="179.5" y2="93.7" stroke="#1D4ED8" strokeWidth="1.4" />
          <line x1="103.3" y1="28.4" x2="120" y2="146" stroke="#B91C1C" strokeWidth="1.6" />
          <circle cx="108.8" cy="67.6" r="3" fill="#B91C1C" />
          <circle cx="112.6" cy="93.7" r="2.2" fill="#0F172A" />
          <circle cx="120" cy="146" r="2.6" fill="#1E3A8A" />
          <text x="99" y="21" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="51" y="99" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="188" y="99" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="120" y="162" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="119" y="65" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">I</text>
          <text x="108" y="109" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="120" y="182" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>AB = 7 · AC = 9 · [DBC] = 2[IBC]</text>
        </svg>
      )}

      {id === 'paperD_dyck_grid_5x5' && (
        <svg viewBox="0 0 240 205" className="h-auto w-full max-w-[240px]" role="img" aria-label="5 by 5 lattice grid from A(0,0) to B(5,5) with forbidden upper triangle above y = x shaded and blocked point P(3,2)">
          {/* Origin A(45,160), cell=30px, B(195,10) */}
          <polygon points="45,160 45,10 195,10" fill="#FEE2E2" fillOpacity="0.6" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={`d-dyck-${i}`}>
              <line x1={45 + i * 30} y1="10" x2={45 + i * 30} y2="160" stroke="#94A3B8" strokeWidth="1" />
              <line x1="45" y1={10 + i * 30} x2="195" y2={10 + i * 30} stroke="#94A3B8" strokeWidth="1" />
            </g>
          ))}
          <rect x="45" y="10" width="150" height="150" fill="none" stroke="#0F172A" strokeWidth="1.7" />
          <line x1="45" y1="160" x2="195" y2="10" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Start A(0,0), End B(5,5), Blocked P(3,2) */}
          <circle cx="45" cy="160" r="4.2" fill="#1E3A8A" />
          <circle cx="195" cy="10" r="4.2" fill="#1E3A8A" />
          <circle cx="135" cy="100" r="5" fill="#B91C1C" />
          <line x1="131.5" y1="96.5" x2="138.5" y2="103.5" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="138.5" y1="96.5" x2="131.5" y2="103.5" stroke="#FFFFFF" strokeWidth="1.6" />
          <text x="35" y="168" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="204" y="16" fontSize="11.5" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="143" y="114" fontSize="11" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>P(3,2)</text>
          <text x="120" y="180" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Stay on or below y = x · avoid P(3,2)</text>
          <text x="120" y="195" textAnchor="middle" fontSize="10.5" fill="#64748B" fontFamily={MATH_FONT}>Steps: Right (R) and Up (U) only</text>
        </svg>
      )}

      {id === 'paperD_wheel_w6' && (
        <svg viewBox="0 0 240 180" className="h-auto w-full max-w-[240px]" role="img" aria-label="Wheel graph W6 consisting of a 5-vertex outer cycle and a central vertex connected to all five outer vertices">
          {/* Center (120,86); outer pentagon r=58: (120,28), (175.2,68.1), (154.1,132.9), (85.9,132.9), (64.8,68.1) */}
          <polygon points="120,28 175.2,68.1 154.1,132.9 85.9,132.9 64.8,68.1" fill="#EFF6FF" fillOpacity="0.45" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {[
            [120, 28],
            [175.2, 68.1],
            [154.1, 132.9],
            [85.9, 132.9],
            [64.8, 68.1],
          ].map(([vx, vy], i) => (
            <line key={`w6-spoke-${i}`} x1="120" y1="86" x2={vx} y2={vy} stroke="#1E3A8A" strokeWidth="1.8" />
          ))}
          {[
            [120, 28],
            [175.2, 68.1],
            [154.1, 132.9],
            [85.9, 132.9],
            [64.8, 68.1],
          ].map(([vx, vy], i) => (
            <circle key={`w6-v-${i}`} cx={vx} cy={vy} r="6.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          ))}
          <circle cx="120" cy="86" r="7" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="2" />
          <text x="120" y="166" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>6 vertices · 10 edges · 4 colors</text>
        </svg>
      )}

      {id === 'paperD_board_tiling_2x8' && (
        <svg viewBox="0 0 260 148" className="h-auto w-full max-w-[260px]" role="img" aria-label="2 by 8 rectangular board with sample 1 by 2 domino and 2 by 2 square tiles shown below">
          {/* 2x8 grid: x from 18 to 242 (cell=28), y from 20 to 76 */}
          <rect x="18" y="20" width="224" height="56" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          {[1, 2, 3, 4, 5, 6, 7].map((c) => (
            <line key={`bt-c-${c}`} x1={18 + c * 28} y1="20" x2={18 + c * 28} y2="76" stroke="#64748B" strokeWidth="1.1" />
          ))}
          <line x1="18" y1="48" x2="242" y2="48" stroke="#64748B" strokeWidth="1.1" />
          <text x="130" y="13" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>2 × 8 Board</text>
          {/* Sample tiles */}
          <rect x="42" y="96" width="44" height="22" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.6" />
          <line x1="64" y1="96" x2="64" y2="118" stroke="#1E3A8A" strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="64" y="136" textAnchor="middle" fontSize="10.5" fill="#475569" fontFamily={MATH_FONT}>1 × 2 domino</text>
          <rect x="112" y="88" width="22" height="44" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.6" />
          <line x1="112" y1="110" x2="134" y2="110" stroke="#1E3A8A" strokeWidth="0.9" strokeDasharray="2 2" />
          <rect x="172" y="88" width="42" height="42" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
          <text x="193" y="143" textAnchor="middle" fontSize="10.5" fill="#B91C1C" fontFamily={MATH_FONT}>2 × 2 square (≥ 1)</text>
        </svg>
      )}

      {id === 'paperD_decagon_quad' && (
        <svg viewBox="0 0 240 185" className="h-auto w-full max-w-[240px]" role="img" aria-label="Regular polygon with 10 sides with one valid quadrilateral sharing no side with the polygon highlighted">
          {/* Regular 10-gon center (120,86), r=62; sample quad vertices A1(120,24), A3(179,66.8), A5(156.4,136.2), A8(61,105.2) */}
          <polygon
            points={regularPolygonPoints(120, 86, 62, 10, -90)}
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="1.8"
          />
          <polygon points="120,24 179,66.8 156.4,136.2 61,105.2" fill="#BFDBFE" fillOpacity="0.65" stroke="#1E3A8A" strokeWidth="1.8" strokeLinejoin="round" />
          {Array.from({ length: 10 }, (_, i) => {
            const ang = ((-90 + i * 36) * Math.PI) / 180;
            const x = 120 + 62 * Math.cos(ang);
            const y = 86 + 62 * Math.sin(ang);
            const active = i === 0 || i === 2 || i === 4 || i === 7;
            return (
              <circle
                key={`dec-v-${i}`}
                cx={x}
                cy={y}
                r={active ? 4 : 2.6}
                fill={active ? '#1E3A8A' : '#475569'}
              />
            );
          })}
          <text x="120" y="168" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Convex 10 sides · sample valid quadrilateral</text>
        </svg>
      )}

      {/* ---------- PAPER E ---------- */}

      {id === 'paperE_cyclic_angle' && (
        <svg viewBox="0 0 265 188" className="h-auto w-full max-w-[265px]" role="img" aria-label="Circle with diameter AB, point D on minor arc AC, and tangent at C meeting AB extended at T with BC equal to BT">
          {/* Exact 30-60-90 geometry: O(98,96), R=52; A(46,96), B(150,96), C(124,51.0), T(202,96), D(64.6,56.2) */}
          <circle cx="98" cy="96" r="52" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <polygon points="46,96 150,96 124,51 64.6,56.2" fill="#EFF6FF" fillOpacity="0.55" stroke="#1E3A8A" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="150" y1="96" x2="202" y2="96" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="124" y1="51" x2="202" y2="96" stroke="#B91C1C" strokeWidth="1.9" />
          {/* Tick marks showing BC = BT */}
          <line x1="133" y1="71" x2="141" y2="75" stroke="#1D4ED8" strokeWidth="1.7" />
          <line x1="176" y1="91" x2="176" y2="101" stroke="#1D4ED8" strokeWidth="1.7" />
          <circle cx="98" cy="96" r="2.8" fill="#0F172A" />
          <circle cx="46" cy="96" r="3" fill="#0F172A" />
          <circle cx="150" cy="96" r="3" fill="#0F172A" />
          <circle cx="124" cy="51" r="3" fill="#B91C1C" />
          <circle cx="202" cy="96" r="3" fill="#B91C1C" />
          <circle cx="64.6" cy="56.2" r="3" fill="#1E3A8A" />
          <text x="33" y="100" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="150" y="114" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="128" y="42" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="52" y="51" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="209" y="100" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">T</text>
          <text x="98" y="111" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="76" y="72" fontSize="12" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_FONT}>?</text>
          <text x="132" y="176" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Tangent CT · diameter AB · BC = BT</text>
        </svg>
      )}

      {id === 'paperE_isosceles_trapezium' && (
        <svg viewBox="0 0 260 185" className="h-auto w-full max-w-[260px]" role="img" aria-label="Circle inscribed inside an isosceles trapezium ABCD with parallel bases CD=8 cm and AB=18 cm">
          {/* Exact scale 9px/unit: circle O(130,88) r=54; A(49,142), B(211,142), C(166,34), D(94,34) */}
          <polygon points="49,142 211,142 166,34 94,34" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="130" cy="88" r="54" fill="#FFFFFF" fillOpacity="0.85" stroke="#1E3A8A" strokeWidth="1.9" />
          <circle cx="130" cy="88" r="2.8" fill="#1E3A8A" />
          <text x="130" y="24" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>8 cm</text>
          <text x="130" y="162" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>18 cm</text>
          <text x="37" y="148" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="217" y="148" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="172" y="30" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="80" y="30" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="130" y="179" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Inscribed circle · AB ∥ CD · AD = BC</text>
        </svg>
      )}

      {id === 'paperE_rect_fold' && (
        <svg viewBox="0 0 265 186" className="h-auto w-full max-w-[265px]" role="img" aria-label="Rectangle ABCD with AB=16 cm and BC=12 cm, crease EF folding corner C onto A">
          {/* Exact scale 10px/unit: A(45,28), B(205,28), C(205,148), D(45,148); E(170,28), F(80,148), M(125,88) */}
          <rect x="45" y="28" width="160" height="120" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <line x1="45" y1="28" x2="205" y2="148" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="170" y1="28" x2="80" y2="148" stroke="#B91C1C" strokeWidth="2.3" />
          {/* Exact right-angle marker at midpoint M(125,88): unit MC=(0.8,0.6), unit ME=(0.6,-0.8), size=10 */}
          <polyline points="131,80 139,86 133,94" fill="none" stroke="#1D4ED8" strokeWidth="1.3" />
          <circle cx="170" cy="28" r="3.2" fill="#B91C1C" />
          <circle cx="80" cy="148" r="3.2" fill="#B91C1C" />
          <circle cx="125" cy="88" r="2.8" fill="#1D4ED8" />
          <text x="32" y="26" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="211" y="26" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="211" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="31" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="170" y="19" textAnchor="middle" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="80" y="164" textAnchor="middle" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">F</text>
          <text x="108" y="20" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>16</text>
          <text x="217" y="92" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>12</text>
          <text x="155" y="70" fontSize="11.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>EF = ?</text>
          <text x="132" y="180" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Fold corner C onto A · find crease EF</text>
        </svg>
      )}

      {id === 'paperE_square_congruence' && (
        <svg viewBox="0 0 245 190" className="h-auto w-full max-w-[245px]" role="img" aria-label="Square ABCD of side 12 with midpoint E of BC and point F on CD such that angle AEF equals 90 degrees">
          {/* Scale 10px/unit: A(62,28), B(62,148), C(182,148), D(182,28), E(122,148), F(182,118) */}
          <rect x="62" y="28" width="120" height="120" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <polygon points="62,28 122,148 182,118" fill="#DBEAFE" fillOpacity="0.7" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          {/* Exact right-angle marker at E(122,148): unit EA=(-0.447,-0.894), unit EF=(0.894,-0.447), size=11 */}
          <polyline points="117.1,138.2 126.9,133.2 131.8,143.1" fill="none" stroke="#B91C1C" strokeWidth="1.5" />
          <circle cx="122" cy="148" r="3" fill="#1E3A8A" />
          <circle cx="182" cy="118" r="3" fill="#1E3A8A" />
          <text x="49" y="26" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="49" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="188" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="188" y="26" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="122" y="164" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="190" y="122" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">F</text>
          <text x="48" y="92" textAnchor="end" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>12</text>
          <text x="92" y="163" textAnchor="middle" fontSize="11.5" fill="#475569" fontFamily={MATH_FONT}>6</text>
          <text x="152" y="163" textAnchor="middle" fontSize="11.5" fill="#475569" fontFamily={MATH_FONT}>6</text>
          <text x="122" y="182" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>∠AEF = 90° · find shaded area</text>
        </svg>
      )}

      {id === 'paperE_trig_identity' && (
        <svg viewBox="0 0 250 158" className="h-auto w-full max-w-[250px]" role="img" aria-label="Unit-hypotenuse right triangle with acute angle theta illustrating sin theta and cos theta">
          <polygon points="46,120 198,120 198,28" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polyline points="186,120 186,108 198,108" fill="none" stroke="#0F172A" strokeWidth="1.4" />
          <path d="M 80 120 A 34 34 0 0 0 75.1 102.4" fill="none" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="88" y="112" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">θ</text>
          <text x="112" y="65" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>1</text>
          <text x="206" y="80" fontSize="12" fill="#1E3A8A" fontFamily={MATH_FONT}>sin θ</text>
          <text x="126" y="112" textAnchor="middle" fontSize="11.5" fill="#1E3A8A" fontFamily={MATH_FONT}>cos θ</text>
          <text x="125" y="144" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Minimize 9/sin²θ + 4/cos²θ for acute θ</text>
        </svg>
      )}

      {id === 'paperE_intersecting_circles' && (
        <svg viewBox="0 0 265 195" className="h-auto w-full max-w-[265px]" role="img" aria-label="Two intersecting circles of radii 13 and 15 with centers 14 cm apart meeting at A and B">
          {/* Exact scale 5px/unit: O1(92,94) r=65, O2(162,94) r=75, A(117,34), B(117,154), M(117,94) */}
          <circle cx="92" cy="94" r="65" fill="#EFF6FF" fillOpacity="0.35" stroke="#0F172A" strokeWidth="1.9" />
          <circle cx="162" cy="94" r="75" fill="#EFF6FF" fillOpacity="0.35" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="92" y1="94" x2="162" y2="94" stroke="#475569" strokeWidth="1.6" />
          <line x1="92" y1="94" x2="117" y2="34" stroke="#1E3A8A" strokeWidth="1.8" />
          <line x1="162" y1="94" x2="117" y2="34" stroke="#1E3A8A" strokeWidth="1.8" />
          <line x1="117" y1="34" x2="117" y2="154" stroke="#B91C1C" strokeWidth="2.2" />
          <polyline points="117,86 125,86 125,94" fill="none" stroke="#475569" strokeWidth="1.2" />
          <circle cx="92" cy="94" r="3" fill="#0F172A" />
          <circle cx="162" cy="94" r="3" fill="#0F172A" />
          <circle cx="117" cy="34" r="3.2" fill="#B91C1C" />
          <circle cx="117" cy="154" r="3.2" fill="#B91C1C" />
          <text x="117" y="24" textAnchor="middle" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="117" y="170" textAnchor="middle" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="79" y="108" textAnchor="end" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O₁</text>
          <text x="171" y="108" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O₂</text>
          <text x="95" y="61" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>13</text>
          <text x="148" y="61" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>15</text>
          <text x="139" y="109" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569" fontFamily={MATH_FONT}>14</text>
          <text x="132" y="188" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Find common chord AB</text>
        </svg>
      )}

      {id === 'paperE_triangle_similarity' && (
        <svg viewBox="0 0 260 185" className="h-auto w-full max-w-[260px]" role="img" aria-label="Triangle ABC with parallel segment DE dividing AB in ratio 2 to 3, and BE meeting CD at P with triangle PDE shaded">
          {/* A(130,22), B(42,154), C(222,154), D(94.8,74.8), E(166.8,74.8), P(131.1,97.4) */}
          <polygon points="130,22 42,154 222,154" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="131.1,97.4 94.8,74.8 166.8,74.8" fill="#BFDBFE" fillOpacity="0.8" stroke="#1E3A8A" strokeWidth="1.6" />
          <line x1="94.8" y1="74.8" x2="166.8" y2="74.8" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="42" y1="154" x2="166.8" y2="74.8" stroke="#475569" strokeWidth="1.5" />
          <line x1="222" y1="154" x2="94.8" y2="74.8" stroke="#475569" strokeWidth="1.5" />
          <circle cx="131.1" cy="97.4" r="3.2" fill="#B91C1C" />
          <text x="130" y="15" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="29" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="228" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="82" y="75" textAnchor="end" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="174" y="75" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="131" y="114" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          <text x="131" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_FONT}>12</text>
          <text x="104" y="48" textAnchor="end" fontSize="11" fill="#475569" fontFamily={MATH_FONT}>2</text>
          <text x="58" y="116" textAnchor="end" fontSize="11" fill="#475569" fontFamily={MATH_FONT}>3</text>
          <text x="130" y="177" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>DE ∥ BC · AD : DB = 2 : 3 · [△PDE] = 12</text>
        </svg>
      )}

      {id === 'paperE_trig_quad' && (
        <svg viewBox="0 0 260 182" className="h-auto w-full max-w-[260px]" role="img" aria-label="Convex quadrilateral ABCD with angle B=60 degrees, angle D=90 degrees, AB=8, BC=15, CD=5">
          {/* Exact scale 12px/unit: B(28,146), C(208,146), A(76,62.9), D(217.9,86.8) */}
          <polygon points="76,62.9 28,146 208,146 217.9,86.8" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="76" y1="62.9" x2="208" y2="146" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
          {/* 60° arc at B(28,146) */}
          <path d="M 56 146 A 28 28 0 0 0 42 121.8" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="60" y="137" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>60°</text>
          {/* Right angle at D(217.9,86.8): unit DA=(-0.986,-0.166), unit DC=(-0.166,0.986), size=11 */}
          <polyline points="207.1,85.0 205.2,95.8 216.1,97.6" fill="none" stroke="#0F172A" strokeWidth="1.4" />
          <text x="72" y="54" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="15" y="152" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="214" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="225" y="86" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="41" y="99" textAnchor="end" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>8</text>
          <text x="118" y="164" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>15</text>
          <text x="223" y="124" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>5</text>
          <text x="151" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>AD = ?</text>
        </svg>
      )}

      {/* ---------- PAPER F ---------- */}

      {id === 'paperF_pyramid_3d' && (
        <svg viewBox="0 0 280 200" className="h-auto w-full max-w-[280px]" role="img" aria-label="Pyramid V-ABCD with rectangular base ABCD, off-center apex V, and slant edges VA=15, VB=7, VC=20, VD=?">
          {/* Base rectangle ABCD in isometric perspective */}
          <polygon points="48,162 184,162 236,118 100,118" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Hidden/internal dashed altitude V -> H (off-center near B) */}
          <line x1="158" y1="30" x2="158" y2="146" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="48" y1="162" x2="158" y2="146" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="184" y1="162" x2="158" y2="146" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="236" y1="118" x2="158" y2="146" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="100" y1="118" x2="158" y2="146" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <polyline points="158,137 167,137 167,146" fill="none" stroke="#64748B" strokeWidth="1.2" />
          {/* Slant edges */}
          <line x1="158" y1="30" x2="100" y2="118" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="158" y1="30" x2="48" y2="162" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="158" y1="30" x2="184" y2="162" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="158" y1="30" x2="236" y2="118" stroke="#1E3A8A" strokeWidth="2" />
          {/* Vertices */}
          <circle cx="158" cy="30" r="3.4" fill="#1D4ED8" />
          <circle cx="158" cy="146" r="2.8" fill="#64748B" />
          <circle cx="48" cy="162" r="3" fill="#0F172A" />
          <circle cx="184" cy="162" r="3" fill="#0F172A" />
          <circle cx="236" cy="118" r="3" fill="#0F172A" />
          <circle cx="100" cy="118" r="3" fill="#0F172A" />
          {/* Labels */}
          <text x="158" y="21" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">V</text>
          <text x="148" y="156" fontSize="11.5" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">H</text>
          <text x="35" y="168" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="188" y="176" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="243" y="122" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="87" y="114" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          {/* Slant edge values */}
          <text x="86" y="100" textAnchor="end" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>15</text>
          <text x="176" y="102" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>7</text>
          <text x="206" y="69" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>20</text>
          <text x="122" y="64" textAnchor="end" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>VD = ?</text>
        </svg>
      )}

      {id === 'paperF_pyramid_height' && (
        <svg viewBox="0 0 280 205" className="h-auto w-full max-w-[280px]" role="img" aria-label="Triangular pyramid V-ABC with isosceles base AB=AC=30, BC=48, equal lateral edges 65, and height VH">
          {/* Base triangle ABC */}
          <polygon points="40,152 240,152 132,118" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.9" strokeLinejoin="round" />
          {/* Foot H (circumcenter lies slightly outside obtuse base beyond BC) */}
          <line x1="140" y1="24" x2="140" y2="176" stroke="#B91C1C" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="40" y1="152" x2="140" y2="176" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="240" y1="152" x2="140" y2="176" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="132" y1="118" x2="140" y2="176" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
          <polyline points="140,166 150,166 150,176" fill="none" stroke="#B91C1C" strokeWidth="1.2" />
          {/* Lateral edges */}
          <line x1="140" y1="24" x2="40" y2="152" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="140" y1="24" x2="240" y2="152" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="140" y1="24" x2="132" y2="118" stroke="#1E3A8A" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Vertices */}
          <circle cx="140" cy="24" r="3.4" fill="#1D4ED8" />
          <circle cx="40" cy="152" r="3" fill="#0F172A" />
          <circle cx="240" cy="152" r="3" fill="#0F172A" />
          <circle cx="132" cy="118" r="3" fill="#0F172A" />
          <circle cx="140" cy="176" r="2.8" fill="#B91C1C" />
          {/* Labels */}
          <text x="140" y="16" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">V</text>
          <text x="27" y="157" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="247" y="157" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="122" y="114" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="140" y="193" textAnchor="middle" fontSize="12" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">H</text>
          <text x="77" y="84" textAnchor="end" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>65</text>
          <text x="204" y="84" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>65</text>
          <text x="86" y="131" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>30</text>
          <text x="182" y="131" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>30</text>
          <text x="184" y="149" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>48</text>
          <text x="150" y="102" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">h = ?</text>
        </svg>
      )}

      {id === 'paperF_ptolemy_cyclic' && (
        <svg viewBox="0 0 280 190" className="h-auto w-full max-w-[280px]" role="img" aria-label="Cyclic quadrilateral ABCD inscribed in a circle of diameter AC=25 with AB=7 and AD=15">
          {/* True scale 5.2 px/cm: O(140,95), R=65, A(75,95), B(85.2,60.1), C(205,95), D(121.8,157.4) */}
          <circle cx="140" cy="95" r="65" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.9" />
          <polygon points="75,95 85.2,60.1 205,95 121.8,157.4" fill="#EFF6FF" fillOpacity="0.65" stroke="#0F172A" strokeWidth="1.9" strokeLinejoin="round" />
          {/* Diameter AC */}
          <line x1="75" y1="95" x2="205" y2="95" stroke="#1E3A8A" strokeWidth="1.8" />
          {/* Target diagonal BD */}
          <line x1="85.2" y1="60.1" x2="121.8" y2="157.4" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5 3" />
          {/* Right angle markers at B and D */}
          <polyline points="82.7,68.7 91.3,71.2 93.8,62.6" fill="none" stroke="#0F172A" strokeWidth="1.3" />
          <polyline points="116.4,150.2 123.6,144.8 129.0,152.0" fill="none" stroke="#0F172A" strokeWidth="1.3" />
          <circle cx="140" cy="95" r="2.8" fill="#1E3A8A" />
          <circle cx="75" cy="95" r="3" fill="#0F172A" />
          <circle cx="85.2" cy="60.1" r="3" fill="#0F172A" />
          <circle cx="205" cy="95" r="3" fill="#0F172A" />
          <circle cx="121.8" cy="157.4" r="3" fill="#0F172A" />
          <text x="61" y="99" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="74" y="54" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="212" y="99" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="120" y="174" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="72" y="76" textAnchor="end" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>7</text>
          <text x="89" y="137" textAnchor="end" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>15</text>
          <text x="154" y="89" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>25</text>
          <text x="115" y="122" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>BD = ?</text>
        </svg>
      )}

      {id === 'paperF_cyclic_perp' && (
        <svg viewBox="0 0 280 196" className="h-auto w-full max-w-[280px]" role="img" aria-label="Cyclic quadrilateral ABCD with perpendicular diagonals AC and BD meeting at P, AP=9, BP=13, CP=39">
          {/* True scale 2.8 px/cm: O(145,96), R=70, P(103,115.6), A(77.8,115.6), C(212.2,115.6), B(103,152), D(103,40) */}
          <circle cx="145" cy="96" r="70" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.9" />
          <polygon points="77.8,115.6 103,152 212.2,115.6 103,40" fill="#EFF6FF" fillOpacity="0.6" stroke="#0F172A" strokeWidth="1.7" strokeLinejoin="round" />
          {/* Perpendicular diagonals */}
          <line x1="77.8" y1="115.6" x2="212.2" y2="115.6" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="103" y1="40" x2="103" y2="152" stroke="#1E3A8A" strokeWidth="2" />
          {/* Right angle symbol at P */}
          <polyline points="103,105.6 113,105.6 113,115.6" fill="none" stroke="#0F172A" strokeWidth="1.4" />
          {/* Center O and radius indicator */}
          <circle cx="145" cy="96" r="2.8" fill="#B91C1C" />
          <line x1="145" y1="96" x2="195" y2="47" stroke="#B91C1C" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="103" cy="115.6" r="3" fill="#1D4ED8" />
          <circle cx="77.8" cy="115.6" r="3" fill="#0F172A" />
          <circle cx="212.2" cy="115.6" r="3" fill="#0F172A" />
          <circle cx="103" cy="152" r="3" fill="#0F172A" />
          <circle cx="103" cy="40" r="3" fill="#0F172A" />
          <text x="64" y="120" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="99" y="168" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="219" y="120" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="103" y="31" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="111" y="130" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          <text x="148" y="90" fontSize="12" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="180" y="76" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">R = ?</text>
          {/* Lengths */}
          <text x="90" y="110" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>9</text>
          <text x="162" y="130" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>39</text>
          <text x="96" y="139" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>13</text>
        </svg>
      )}

      {id === 'paperF_secants_circle' && (
        <svg viewBox="0 0 260 198" className="h-auto w-full max-w-[260px]" role="img" aria-label="External point P with two secants PAB and PCD forming 120 degrees, PA=7, AB=9, PC=8, asking for chord BD">
          {/* True scale 3.8 px/cm: P(42,100), A(55.3,77), B(72.4,47.3), C(57.2,126.3), D(68.6,146.1), O(127.5,98.9), R=75.5 */}
          <circle cx="127.5" cy="98.9" r="75.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.9" />
          {/* Secants */}
          <line x1="42" y1="100" x2="72.4" y2="47.3" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="42" y1="100" x2="68.6" y2="146.1" stroke="#1E3A8A" strokeWidth="2" />
          {/* Target chord BD */}
          <line x1="72.4" y1="47.3" x2="68.6" y2="146.1" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5 3" />
          {/* 120° angle arc at P */}
          <path d="M 52 82.7 A 20 20 0 0 1 52 117.3" fill="none" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="64" y="104" fontSize="11" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>120°</text>
          {/* Points */}
          <circle cx="42" cy="100" r="3.4" fill="#1D4ED8" />
          <circle cx="55.3" cy="77" r="3" fill="#0F172A" />
          <circle cx="72.4" cy="47.3" r="3" fill="#0F172A" />
          <circle cx="57.2" cy="126.3" r="3" fill="#0F172A" />
          <circle cx="68.6" cy="146.1" r="3" fill="#0F172A" />
          {/* Labels */}
          <text x="27" y="104" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          <text x="41" y="75" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="67" y="38" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="41" y="134" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="61" y="162" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="39" y="88" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>7</text>
          <text x="53" y="58" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>9</text>
          <text x="39" y="121" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>8</text>
          <text x="115" y="103" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>BD = ?</text>
        </svg>
      )}

      {id === 'paperF_tangent_circles' && (
        <svg viewBox="0 0 260 185" className="h-auto w-full max-w-[260px]" role="img" aria-label="Two externally tangent circles of radii 225 and 100 on line l with a smaller tangent circle of radius rho tucked between them">
          {/* True scale 0.28 px/cm: C1(90,97,63), C2(174,132,28), C3(140.4,149.9,10.1), line y=160 */}
          <line x1="16" y1="160" x2="244" y2="160" stroke="#0F172A" strokeWidth="2" />
          <circle cx="90" cy="97" r="63" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="174" cy="132" r="28" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="140.4" cy="149.9" r="10.1" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="2" />
          {/* Radii */}
          <line x1="90" y1="97" x2="90" y2="160" stroke="#1E3A8A" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="174" y1="132" x2="174" y2="160" stroke="#1E3A8A" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="90" cy="97" r="2.8" fill="#1E3A8A" />
          <circle cx="174" cy="132" r="2.8" fill="#1E3A8A" />
          <circle cx="140.4" cy="149.9" r="2.2" fill="#B91C1C" />
          {/* Labels */}
          <text x="97" y="128" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>R = 225</text>
          <text x="206" y="136" fontSize="12" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>r = 100</text>
          <text x="140" y="177" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">ρ = ?</text>
          <text x="236" y="175" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">ℓ</text>
        </svg>
      )}

      {id === 'paperF_chord_tangent' && (
        <svg viewBox="0 0 290 192" className="h-auto w-full max-w-[290px]" role="img" aria-label="Circle of diameter AB=26 with perpendicular chord CD at M (AM=8), midpoint N of CM, and chord AE passing through N">
          {/* True scale 5.6 px/cm: O(145,95), R=72.8, A(72.2,95), B(217.8,95), M(117,95), C(117,27.8), D(117,162.2), N(117,61.4), E(165.4,25.1) */}
          <circle cx="145" cy="95" r="72.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.9" />
          {/* Diameter AB and perpendicular chord CD */}
          <line x1="72.2" y1="95" x2="217.8" y2="95" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="117" y1="27.8" x2="117" y2="162.2" stroke="#1E3A8A" strokeWidth="1.9" />
          {/* Target chord AE through N */}
          <line x1="72.2" y1="95" x2="165.4" y2="25.1" stroke="#B91C1C" strokeWidth="2.1" />
          {/* Right angle at M */}
          <polyline points="117,85 127,85 127,95" fill="none" stroke="#0F172A" strokeWidth="1.3" />
          {/* Midpoint tick marks on CN and NM */}
          <line x1="113" y1="44.6" x2="121" y2="44.6" stroke="#1E3A8A" strokeWidth="1.4" />
          <line x1="113" y1="78.2" x2="121" y2="78.2" stroke="#1E3A8A" strokeWidth="1.4" />
          {/* Points */}
          <circle cx="72.2" cy="95" r="3" fill="#0F172A" />
          <circle cx="217.8" cy="95" r="3" fill="#0F172A" />
          <circle cx="117" cy="95" r="3" fill="#0F172A" />
          <circle cx="117" cy="27.8" r="3" fill="#1E3A8A" />
          <circle cx="117" cy="162.2" r="3" fill="#1E3A8A" />
          <circle cx="117" cy="61.4" r="3.2" fill="#B91C1C" />
          <circle cx="165.4" cy="25.1" r="3.2" fill="#B91C1C" />
          {/* Labels */}
          <text x="58" y="99" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="224" y="99" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="112" y="21" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="113" y="177" fontSize="13" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="122" y="110" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">M</text>
          <text x="124" y="69" fontSize="12.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">N</text>
          <text x="171" y="20" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="95" y="109" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>8</text>
          <text x="169" y="109" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>18</text>
          <text x="148" y="49" fontSize="11.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>AE = ?</text>
        </svg>
      )}

      {id === 'paperF_angle_bisector' && (
        <svg viewBox="0 0 275 184" className="h-auto w-full max-w-[275px]" role="img" aria-label="Triangle ABC with AB=12, AC=15, BC=18, and internal angle bisector AD">
          {/* True scale 10.5 px/cm: A(112.9,47.8), B(42,152), C(231,152), D(126,152) */}
          <polygon points="112.9,47.8 42,152 231,152" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Angle bisector AD */}
          <line x1="112.9" y1="47.8" x2="126" y2="152" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5 3" />
          {/* Equal angle arcs at A */}
          <path d="M 101.7 64.3 A 20 20 0 0 0 115.4 67.6" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M 116.0 72.6 A 25 25 0 0 0 131.6 64.3" fill="none" stroke="#1D4ED8" strokeWidth="1.6" />
          <circle cx="112.9" cy="47.8" r="3" fill="#0F172A" />
          <circle cx="42" cy="152" r="3" fill="#0F172A" />
          <circle cx="231" cy="152" r="3" fill="#0F172A" />
          <circle cx="126" cy="152" r="3.2" fill="#B91C1C" />
          <text x="112" y="37" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="29" y="158" fontSize="13.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="237" y="158" fontSize="13.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="126" y="170" textAnchor="middle" fontSize="13" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="68" y="96" textAnchor="end" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>12</text>
          <text x="181" y="96" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>15</text>
          <text x="182" y="168" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>BC = 18</text>
          <text x="128" y="114" fontSize="12" fontWeight="700" fill="#B91C1C" fontFamily={MATH_FONT}>AD = ?</text>
        </svg>
      )}

      {id === 'paperF_trig_tri' && (
        <svg viewBox="0 0 280 186" className="h-auto w-full max-w-[280px]" role="img" aria-label="Acute triangle ABC with AB=20, altitudes AD and BE meeting at orthocenter H, segment DE highlighted, and tan C equals 4/3">
          {/* True scale 7.5 px/cm: A(65,160), B(215,160), C(166.25,13.75), D(200,115), E(113.6,89.8), H(166.25,126.25) */}
          <polygon points="65,160 215,160 166.25,13.75" fill="#EFF6FF" fillOpacity="0.65" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Altitudes AD and BE */}
          <line x1="65" y1="160" x2="200" y2="115" stroke="#1E3A8A" strokeWidth="1.6" />
          <line x1="215" y1="160" x2="113.6" y2="89.8" stroke="#1E3A8A" strokeWidth="1.6" />
          {/* Highlighted DE and CH */}
          <line x1="200" y1="115" x2="113.6" y2="89.8" stroke="#B91C1C" strokeWidth="2.1" />
          <line x1="166.25" y1="13.75" x2="166.25" y2="126.25" stroke="#B91C1C" strokeWidth="1.9" strokeDasharray="4 3" />
          {/* Right angle markers at D and E */}
          <polyline points="191.5,117.8 188.6,109.3 197.2,106.5" fill="none" stroke="#1E3A8A" strokeWidth="1.2" />
          <polyline points="121.0,94.9 126.1,87.5 118.7,82.4" fill="none" stroke="#1E3A8A" strokeWidth="1.2" />
          {/* Vertices */}
          <circle cx="65" cy="160" r="3" fill="#0F172A" />
          <circle cx="215" cy="160" r="3" fill="#0F172A" />
          <circle cx="166.25" cy="13.75" r="3" fill="#0F172A" />
          <circle cx="200" cy="115" r="3" fill="#B91C1C" />
          <circle cx="113.6" cy="89.8" r="3" fill="#B91C1C" />
          <circle cx="166.25" cy="126.25" r="3.2" fill="#B91C1C" />
          {/* Labels */}
          <text x="51" y="165" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="221" y="165" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="166" y="10" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="208" y="114" fontSize="12.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="100" y="88" fontSize="12.5" fontWeight="600" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="166" y="143" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">H</text>
          <text x="140" y="177" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>AB = 20</text>
          <text x="210" y="42" fontSize="11.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>tan C = 4/3</text>
        </svg>
      )}

      {id === 'paperF_circle_chords' && (
        <svg viewBox="0 0 220 200" className="h-auto w-full max-w-[220px]" role="img" aria-label="Circle with 8 numbered points showing a sample set of 3 chords with exactly one interior intersection">
          <circle cx="110" cy="100" r="68" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.9" />
          {/* Sample valid configuration: chords (1,4) and (2,6) intersect once; chord (7,8) is isolated; points 3,5 unused */}
          {(() => {
            const pts = Array.from({ length: 8 }, (_, k) => {
              const ang = -Math.PI / 2 + (k * 2 * Math.PI) / 8;
              return {
                x: 110 + 68 * Math.cos(ang),
                y: 100 + 68 * Math.sin(ang),
                lx: 110 + 84 * Math.cos(ang),
                ly: 100 + 84 * Math.sin(ang) + 4,
              };
            });
            return (
              <>
                <line x1={pts[0].x} y1={pts[0].y} x2={pts[3].x} y2={pts[3].y} stroke="#1D4ED8" strokeWidth="2.1" />
                <line x1={pts[1].x} y1={pts[1].y} x2={pts[5].x} y2={pts[5].y} stroke="#1D4ED8" strokeWidth="2.1" />
                <line x1={pts[6].x} y1={pts[6].y} x2={pts[7].x} y2={pts[7].y} stroke="#0F766E" strokeWidth="2.1" />
                <circle cx="129.9" cy="80.1" r="4" fill="#B91C1C" />
                {pts.map((p, idx) => (
                  <g key={idx}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="3.8"
                      fill={idx === 2 || idx === 4 ? '#FFFFFF' : '#0F172A'}
                      stroke="#0F172A"
                      strokeWidth="1.6"
                    />
                    <text x={p.lx} y={p.ly} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155" fontFamily={MATH_FONT}>
                      {idx + 1}
                    </text>
                  </g>
                ))}
              </>
            );
          })()}
        </svg>
      )}

      {id === 'paperF_euler_house' && (
        <svg viewBox="0 0 220 205" className="h-auto w-full max-w-[220px]" role="img" aria-label="Labeled house graph with 5 vertices A, B, C, D, E and 8 edges including crossing diagonals AC and BD">
          {/* Square base A(55,175), B(165,175), C(165,85), D(55,85), roof apex E(110,28) */}
          <polygon points="55,175 165,175 165,85 110,28 55,85" fill="#EFF6FF" fillOpacity="0.55" stroke="none" />
          {/* Diagonals AC and BD (with clean gap at crossing so no vertex is implied) */}
          <line x1="55" y1="175" x2="165" y2="85" stroke="#1E3A8A" strokeWidth="2.1" />
          <line x1="165" y1="175" x2="117" y2="135.7" stroke="#1E3A8A" strokeWidth="2.1" />
          <line x1="103" y1="124.3" x2="55" y2="85" stroke="#1E3A8A" strokeWidth="2.1" />
          {/* Outer edges + crossbar CD */}
          <line x1="55" y1="175" x2="165" y2="175" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="165" y1="175" x2="165" y2="85" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="165" y1="85" x2="55" y2="85" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="55" y1="85" x2="55" y2="175" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="55" y1="85" x2="110" y2="28" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="165" y1="85" x2="110" y2="28" stroke="#0F172A" strokeWidth="2.2" />
          {/* Vertices */}
          <circle cx="55" cy="175" r="4.5" fill="#1D4ED8" />
          <circle cx="165" cy="175" r="4.5" fill="#B91C1C" />
          <circle cx="165" cy="85" r="3.8" fill="#0F172A" />
          <circle cx="55" cy="85" r="3.8" fill="#0F172A" />
          <circle cx="110" cy="28" r="3.8" fill="#0F172A" />
          {/* Labels */}
          <text x="38" y="182" fontSize="13.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="174" y="182" fontSize="13.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="174" y="88" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="38" y="88" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="110" y="19" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
        </svg>
      )}

      {id === 'paperF_cube_paths' && (
        <svg viewBox="0 0 240 205" className="h-auto w-full max-w-[240px]" role="img" aria-label="Cube graph ABCD-EFGH highlighting start vertex A and diagonally opposite target vertex G">
          {/* Front face A(52,168), B(148,168), F(148,72), E(52,72); Back face D(98,128), C(194,128), G(194,32), H(98,32) */}
          {/* Hidden back edges */}
          <line x1="52" y1="168" x2="98" y2="128" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="98" y1="128" x2="194" y2="128" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="98" y1="128" x2="98" y2="32" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          {/* Visible edges */}
          <polygon points="52,168 148,168 148,72 52,72" fill="#EFF6FF" fillOpacity="0.45" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="148" y1="168" x2="194" y2="128" stroke="#0F172A" strokeWidth="2" />
          <line x1="148" y1="72" x2="194" y2="32" stroke="#0F172A" strokeWidth="2" />
          <line x1="52" y1="72" x2="98" y2="32" stroke="#0F172A" strokeWidth="2" />
          <line x1="194" y1="128" x2="194" y2="32" stroke="#0F172A" strokeWidth="2" />
          <line x1="98" y1="32" x2="194" y2="32" stroke="#0F172A" strokeWidth="2" />
          {/* Sample path A -> B -> C -> D -> H -> G */}
          <polyline points="52,168 148,168 194,128" fill="none" stroke="#1D4ED8" strokeWidth="2.6" />
          <polyline points="194,128 194,32" fill="none" stroke="#1D4ED8" strokeWidth="2.6" strokeDasharray="5 3" />
          {/* Vertices */}
          <circle cx="52" cy="168" r="4.8" fill="#1D4ED8" />
          <circle cx="194" cy="32" r="4.8" fill="#B91C1C" />
          <circle cx="148" cy="168" r="3" fill="#0F172A" />
          <circle cx="194" cy="128" r="3" fill="#0F172A" />
          <circle cx="98" cy="128" r="2.8" fill="#64748B" />
          <circle cx="52" cy="72" r="3" fill="#0F172A" />
          <circle cx="148" cy="72" r="3" fill="#0F172A" />
          <circle cx="98" cy="32" r="3" fill="#0F172A" />
          {/* Labels */}
          <text x="36" y="176" fontSize="13.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="154" y="182" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="202" y="133" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="84" y="124" fontSize="12" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="36" y="75" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="135" y="88" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">F</text>
          <text x="202" y="34" fontSize="13.5" fontWeight="700" fill="#B91C1C" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">G</text>
          <text x="95" y="23" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">H</text>
        </svg>
      )}
    </div>
  );
}
