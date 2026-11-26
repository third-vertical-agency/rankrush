import { getLayer, layersOf } from "@/data/earthLayers";

const CYAN = "#22d3ee";
const GREEN = "#34d399";
const RED = "#f87171";

/**
 * Props
 *  topic       "atmosphere" | "interior"
 *  highlightId layer outlined in cyan (the "which layer is this?" question)
 *  correctId   layer outlined in green (revealed answer)
 *  wrongId     layer outlined in red (the player's wrong pick)
 *  showLabels  show layer names (hidden during a question so they don't give the answer away)
 *  onLayerClick(id)  makes the layers tappable
 */
export default function LayerDiagram({
  topic,
  className = "h-full w-full",
  ...props
}) {
  return topic === "interior" ? (
    <InteriorDiagram className={className} {...props} />
  ) : (
    <AtmosphereDiagram className={className} {...props} />
  );
}

/* ───────────────────────── shared helpers ───────────────────────── */

function look(id, { highlightId, correctId, wrongId, showLabels }) {
  const hasFocus = Boolean(highlightId || correctId || wrongId);
  const isCorrect = id === correctId;
  const isWrong = id === wrongId;
  const isHighlight = id === highlightId;
  const active = isCorrect || isWrong || isHighlight;

  return {
    active,
    // dim the other layers, but keep their names readable when labels are on
    opacity: hasFocus && !active ? (showLabels ? 0.55 : 0.3) : 1,
    stroke: isCorrect
      ? GREEN
      : isWrong
        ? RED
        : isHighlight
          ? CYAN
          : "rgba(255,255,255,0.28)",
    strokeWidth: active ? 3 : 1,
  };
}

// Draw the focused layer last so its outline is never covered by a neighbour.
const inDrawOrder = (layers, props) =>
  [...layers].sort(
    (a, b) =>
      Number(look(a.id, props).active) - Number(look(b.id, props).active),
  );

function Layer({ id, index, props, children }) {
  const { onLayerClick, showLabels } = props;
  const interactive = Boolean(onLayerClick);

  return (
    <g
      opacity={look(id, props).opacity}
      style={{
        transition: "opacity .25s",
        cursor: interactive ? "pointer" : "default",
      }}
      className={
        interactive ? "hover:brightness-125 focus:outline-none" : undefined
      }
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={
        interactive
          ? showLabels
            ? getLayer(id).name
            : `Layer ${index + 1}`
          : undefined
      }
      onClick={interactive ? () => onLayerClick(id) : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onLayerClick(id);
              }
            }
          : undefined
      }
    >
      {children(look(id, props))}
    </g>
  );
}

function Text({
  x,
  y,
  size = 12,
  weight = 700,
  fill = "#fff",
  children,
  anchor = "middle",
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
      dominantBaseline="middle"
      stroke="#0b1220"
      strokeWidth="3"
      paintOrder="stroke"
      strokeLinejoin="round"
      style={{ pointerEvents: "none" }}
    >
      {children}
    </text>
  );
}

// Name + range when labels are on, "?" when the layer is the one being asked about.
function LayerLabel({
  layer,
  x,
  y,
  showLabels,
  active,
  sub = true,
  size = 14,
}) {
  if (showLabels) {
    return (
      <>
        <Text x={x} y={sub ? y - 8 : y} size={size}>
          {layer.name}
        </Text>
        {sub && (
          <Text
            x={x}
            y={y + (size < 13 ? 8 : 9)}
            size={size < 13 ? 9 : 10}
            weight={500}
            fill="#e2e8f0"
          >
            {layer.short}
          </Text>
        )}
      </>
    );
  }
  return active ? (
    <Text x={x} y={y} size={size + 12}>
      ?
    </Text>
  ) : null;
}

/* ───────────────────────── atmosphere ───────────────────────── */

// [top y, height] of each band — not to scale, so the thin lower layers stay readable.
const ATM_GEO = {
  exosphere: [0, 110],
  thermosphere: [110, 120],
  mesosphere: [230, 80],
  stratosphere: [310, 90],
  troposphere: [400, 70],
};
const ATM_STOPS = [
  "#0b0820",
  "#1e1b4b",
  "#4c1d95",
  "#3730a3",
  "#1d4ed8",
  "#38bdf8",
];
const BAND_X = 66;
const BAND_W = 264;
const BAND_CX = BAND_X + BAND_W / 2;

const ATM_TICKS = [
  { y: 470, t: "0 km" },
  { y: 400, t: "12 km" },
  { y: 310, t: "50 km" },
  { y: 230, t: "85 km" },
  { y: 110, t: "600 km" },
  { y: 12, t: "10,000 km" },
];

function AtmosphereDecor({ id, showLabels }) {
  switch (id) {
    case "exosphere":
      return (
        <g>
          {[
            [90, 30],
            [140, 78],
            [205, 22],
            [252, 90],
            [305, 34],
            [118, 98],
            [300, 98],
            [175, 100],
          ].map(([x, y]) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="1.3"
              fill="#fff"
              opacity=".8"
            />
          ))}
          <text x="296" y="62" fontSize="20" textAnchor="middle">
            🛰️
          </text>
        </g>
      );
    case "thermosphere":
      return (
        <g>
          <path
            d="M66 214 Q 91 184 116 214 T 166 214 T 216 214 T 266 214 T 316 214"
            fill="none"
            stroke="#34d399"
            strokeWidth="5"
            opacity=".55"
          />
          <path
            d="M66 200 Q 91 176 116 200 T 166 200 T 216 200 T 266 200 T 316 200"
            fill="none"
            stroke="#a7f3d0"
            strokeWidth="3"
            opacity=".4"
          />
          {/* International Space Station */}
          <g transform="translate(290 158)">
            <rect x="-9" y="-2" width="18" height="4" fill="#e2e8f0" />
            <rect x="-19" y="-7" width="7" height="14" fill="#60a5fa" />
            <rect x="12" y="-7" width="7" height="14" fill="#60a5fa" />
          </g>
          {showLabels && (
            <text
              x="290"
              y="177"
              fontSize="9"
              fill="#e2e8f0"
              textAnchor="middle"
            >
              ISS
            </text>
          )}
        </g>
      );
    case "mesosphere":
      return (
        <g>
          <ellipse
            cx="108"
            cy="248"
            rx="30"
            ry="4"
            fill="#bae6fd"
            opacity=".35"
          />
          <ellipse
            cx="150"
            cy="256"
            rx="22"
            ry="3"
            fill="#bae6fd"
            opacity=".3"
          />
          <line
            x1="298"
            y1="240"
            x2="262"
            y2="290"
            stroke="#fb923c"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="262" cy="290" r="4.5" fill="#fde68a" />
        </g>
      );
    case "stratosphere":
      return (
        <g>
          <rect
            x={BAND_X}
            y="338"
            width={BAND_W}
            height="26"
            fill="#22d3ee"
            opacity=".16"
            stroke="#67e8f9"
            strokeDasharray="5 4"
          />
          {showLabels && (
            <text
              x="322"
              y="351"
              fontSize="10"
              fill="#67e8f9"
              textAnchor="end"
              dominantBaseline="middle"
            >
              ozone layer
            </text>
          )}
          <text x="100" y="392" fontSize="18" textAnchor="middle">
            🎈
          </text>
        </g>
      );
    case "troposphere":
      return (
        <g>
          <polygon points="66,470 92,419 118,470" fill="#64748b" />
          <polygon points="85,432 92,419 99,432 92,436" fill="#f1f5f9" />
          <text x="136" y="456" fontSize="22" textAnchor="middle">
            ☁️
          </text>
          <text x="292" y="452" fontSize="20" textAnchor="middle">
            🌧️
          </text>
          <text x="306" y="418" fontSize="15" textAnchor="middle">
            ✈️
          </text>
        </g>
      );
    default:
      return null;
  }
}

function AtmosphereDiagram({ className, ...props }) {
  const { showLabels } = props;
  const layers = layersOf("atmosphere");

  return (
    <svg
      viewBox="0 0 480 520"
      className={className}
      role="img"
      aria-label="Diagram of the five layers of Earth's atmosphere"
    >
      <defs>
        {layers.map((l, i) => (
          <linearGradient
            key={l.id}
            id={`atm-${l.id}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0" stopColor={ATM_STOPS[i]} />
            <stop offset="1" stopColor={ATM_STOPS[i + 1]} />
          </linearGradient>
        ))}
      </defs>

      {inDrawOrder(layers, props).map((l) => {
        const [y, h] = ATM_GEO[l.id];
        const index = layers.indexOf(l);
        return (
          <Layer key={l.id} id={l.id} index={index} props={props}>
            {(lk) => (
              <>
                <rect
                  x={BAND_X}
                  y={y}
                  width={BAND_W}
                  height={h}
                  fill={`url(#atm-${l.id})`}
                  stroke={lk.stroke}
                  strokeWidth={lk.strokeWidth}
                />
                <g style={{ pointerEvents: "none" }}>
                  <AtmosphereDecor id={l.id} showLabels={showLabels} />
                </g>
                <LayerLabel
                  layer={l}
                  x={BAND_CX}
                  y={y + h / 2}
                  showLabels={showLabels}
                  active={lk.active}
                />
              </>
            )}
          </Layer>
        );
      })}

      {/* ground */}
      <rect x="0" y="470" width="480" height="50" fill="#14532d" />
      <line
        x1="0"
        y1="470"
        x2="480"
        y2="470"
        stroke="#22c55e"
        strokeWidth="2"
      />
      {showLabels && (
        <text
          x={BAND_CX}
          y="496"
          fontSize="11"
          fill="#bbf7d0"
          textAnchor="middle"
        >
          Earth's surface
        </text>
      )}

      {/* Kármán line */}
      {showLabels && (
        <g style={{ pointerEvents: "none" }}>
          <line
            x1={BAND_X}
            y1="226"
            x2={BAND_X + BAND_W}
            y2="226"
            stroke="#f472b6"
            strokeDasharray="4 3"
          />
          <text x="326" y="218" fontSize="9" fill="#f9a8d4" textAnchor="end">
            Kármán line · 100 km
          </text>
        </g>
      )}

      {/* altitude ticks */}
      {ATM_TICKS.map(({ y, t }) => (
        <g key={t}>
          <line x1="61" y1={y} x2={BAND_X} y2={y} stroke="#94a3b8" />
          <text x="58" y={y + 3} fontSize="10" fill="#94a3b8" textAnchor="end">
            {t}
          </text>
        </g>
      ))}

      {/* temperature profile */}
      <g style={{ pointerEvents: "none" }}>
        <rect
          x="346"
          y="0"
          width="130"
          height="470"
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(255,255,255,0.12)"
        />
        <text
          x="411"
          y="14"
          fontSize="11"
          fill="#cbd5e1"
          textAnchor="middle"
          fontWeight="600"
        >
          Temperature
        </text>
        <polyline
          points="420,470 372,400 418,310 360,230 446,110 466,40"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {[
          [420, 470],
          [372, 400],
          [418, 310],
          [360, 230],
          [446, 110],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#fbbf24" />
        ))}
        <text x="411" y="494" fontSize="9" fill="#e2e8f0" textAnchor="middle">
          ◄ colder · hotter ►
        </text>
        {showLabels && (
          <>
            <text
              x="418"
              y="460"
              fontSize="9"
              fill="#fde68a"
              textAnchor="middle"
            >
              15 °C
            </text>
            <text
              x="372"
              y="414"
              fontSize="9"
              fill="#fde68a"
              textAnchor="middle"
            >
              −56 °C
            </text>
            <text
              x="426"
              y="300"
              fontSize="9"
              fill="#fde68a"
              textAnchor="middle"
            >
              ~0 °C
            </text>
            <text
              x="372"
              y="244"
              fontSize="9"
              fill="#fde68a"
              textAnchor="middle"
            >
              −90 °C
            </text>
            <text
              x="416"
              y="98"
              fontSize="9"
              fill="#fde68a"
              textAnchor="middle"
            >
              1,500 °C+
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

/* ───────────────────────── earth's interior ───────────────────────── */

const CX = 185;
const CY = 210;
// [outer radius, inner radius, label y]
const RINGS = {
  crust: [180, 172, 15],
  "upper-mantle": [172, 153, 48],
  "lower-mantle": [153, 98, 85],
  "outer-core": [98, 36, 143],
  "inner-core": [36, 0, CY],
};
// depth range in km for the true-scale strip on the right
const DEPTHS = {
  crust: [0, 35],
  "upper-mantle": [35, 660],
  "lower-mantle": [660, 2890],
  "outer-core": [2890, 5150],
  "inner-core": [5150, 6371],
};
const STRIP_X = 424;
const STRIP_W = 22;
const STRIP_Y0 = CY - 180;
const STRIP_SCALE = 360 / 6371;
const INT_TICKS = [
  { km: 0, t: "0 km" },
  { km: 660, t: "660" },
  { km: 2890, t: "2,890" },
  { km: 5150, t: "5,150" },
  { km: 6371, t: "6,371 km" },
];

const circle = (r) =>
  `M${CX - r} ${CY}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const ring = (ro, ri) => circle(ro) + (ri > 0 ? circle(ri) : "");

function InteriorDiagram({ className, ...props }) {
  const { showLabels } = props;
  const layers = layersOf("interior");

  return (
    <svg
      viewBox="0 0 500 420"
      className={className}
      role="img"
      aria-label="Cross-section diagram of the layers of Earth's interior"
    >
      {inDrawOrder(layers, props).map((l) => {
        const [ro, ri, labelY] = RINGS[l.id];
        const [k0, k1] = DEPTHS[l.id];
        const stripY = STRIP_Y0 + k0 * STRIP_SCALE;
        const stripH = Math.max((k1 - k0) * STRIP_SCALE, 3);
        const index = layers.indexOf(l);

        return (
          <Layer key={l.id} id={l.id} index={index} props={props}>
            {(lk) => (
              <>
                <path
                  d={ring(ro, ri)}
                  fillRule="evenodd"
                  fill={l.color}
                  stroke={lk.stroke}
                  strokeWidth={lk.strokeWidth}
                />
                <rect
                  x={STRIP_X}
                  y={stripY}
                  width={STRIP_W}
                  height={stripH}
                  fill={l.color}
                  stroke={lk.stroke}
                  strokeWidth={lk.active ? 2 : 0.5}
                />
                <LayerLabel
                  layer={l}
                  x={CX}
                  y={labelY}
                  showLabels={showLabels}
                  active={lk.active}
                  sub={
                    l.id === "lower-mantle" ||
                    l.id === "outer-core" ||
                    l.id === "inner-core"
                  }
                  size={
                    l.id === "inner-core"
                      ? 12
                      : l.id === "crust" || l.id === "upper-mantle"
                        ? 11
                        : 14
                  }
                />
              </>
            )}
          </Layer>
        );
      })}

      <g style={{ pointerEvents: "none" }}>
        <text x="435" y="16" fontSize="9" fill="#94a3b8" textAnchor="middle">
          Depth (true scale)
        </text>
        {INT_TICKS.map(({ km, t }) => (
          <g key={t}>
            <line
              x1={STRIP_X + STRIP_W}
              y1={STRIP_Y0 + km * STRIP_SCALE}
              x2={STRIP_X + STRIP_W + 5}
              y2={STRIP_Y0 + km * STRIP_SCALE}
              stroke="#94a3b8"
            />
            <text
              x={STRIP_X + STRIP_W + 8}
              y={STRIP_Y0 + km * STRIP_SCALE + 3}
              fontSize="10"
              fill="#94a3b8"
            >
              {t}
            </text>
          </g>
        ))}
        <text x={CX} y="410" fontSize="9" fill="#64748b" textAnchor="middle">
          Circle not to scale — the crust is drawn thicker than it really is
        </text>
      </g>
    </svg>
  );
}
