import { CONTINENTS } from "@/data/continents";
import {
  CONTINENT_LABELS,
  CONTINENT_SHAPES,
  MAP_HEIGHT,
  MAP_LINES,
  MAP_WIDTH,
  OCEAN_LABELS,
  SPHERE,
} from "@/data/continentShapes";

const CYAN = "#22d3ee";
const GREEN = "#34d399";
const RED = "#f87171";

function look(id, { highlightId, correctId, wrongId, showLabels }) {
  const hasFocus = Boolean(highlightId || correctId || wrongId);
  const isCorrect = id === correctId;
  const isWrong = id === wrongId;
  const isHighlight = id === highlightId;
  const active = isCorrect || isWrong || isHighlight;

  return {
    active,
    // dim the other continents, but keep their names readable when labels are on
    opacity: hasFocus && !active ? (showLabels ? 0.45 : 0.25) : 1,
    stroke: isCorrect
      ? GREEN
      : isWrong
        ? RED
        : isHighlight
          ? CYAN
          : "rgba(15,23,42,0.9)",
    strokeWidth: active ? 2.5 : 0.8,
  };
}

function Label({ x, y, size, children }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight="700"
      fill="#fff"
      textAnchor="middle"
      dominantBaseline="middle"
      stroke="#0b1220"
      strokeWidth="4"
      paintOrder="stroke"
      strokeLinejoin="round"
      style={{ pointerEvents: "none" }}
    >
      {children}
    </text>
  );
}

/**
 * Props
 *  highlightId  continent outlined in cyan (the "which continent is this?" question)
 *  correctId    continent outlined in green (revealed answer)
 *  wrongId      continent outlined in red (the player's wrong pick)
 *  showLabels   show continent names (hidden during a question)
 *  onContinentClick(id)  makes continents tappable
 */
export default function WorldMap({
  highlightId = null,
  correctId = null,
  wrongId = null,
  showLabels = false,
  onContinentClick,
  className = "h-full w-full",
}) {
  const state = { highlightId, correctId, wrongId, showLabels };
  const interactive = Boolean(onContinentClick);

  // Draw the focused continent last so its outline is never covered by a neighbour.
  const ordered = [...CONTINENTS].sort(
    (a, b) =>
      Number(look(a.id, state).active) - Number(look(b.id, state).active),
  );

  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className={className}
      role="img"
      aria-label="World map of the seven continents"
    >
      {/* ocean */}
      <path
        d={SPHERE}
        fill="#0b2236"
        stroke="#1e3a5f"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />

      {/* equator, tropics, prime meridian */}
      <g style={{ pointerEvents: "none" }}>
        {Object.entries(MAP_LINES).map(([key, line]) => (
          <g key={key}>
            <path
              d={line.d}
              fill="none"
              stroke={key === "equator" ? "#38bdf8" : "#64748b"}
              strokeWidth="1"
              strokeDasharray="5 5"
              opacity="0.7"
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={line.at[0] + (key === "primeMeridian" ? 5 : 6)}
              y={line.at[1] - 4}
              fontSize="11"
              fill="#94a3b8"
            >
              {line.label}
            </text>
          </g>
        ))}

        {OCEAN_LABELS.map((o) => (
          <text
            key={o.name}
            x={o.at[0]}
            y={o.at[1]}
            fontSize="14"
            fontStyle="italic"
            fill="#7dd3fc"
            opacity="0.75"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {o.name}
          </text>
        ))}
      </g>

      {/* continents */}
      {ordered.map((c, i) => {
        const lk = look(c.id, state);
        return (
          <g
            key={c.id}
            opacity={lk.opacity}
            style={{
              transition: "opacity .25s",
              cursor: interactive ? "pointer" : "default",
            }}
            className={
              interactive
                ? "hover:brightness-125 focus:outline-none"
                : undefined
            }
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={
              interactive
                ? showLabels
                  ? c.name
                  : `Continent ${i + 1}`
                : undefined
            }
            onClick={interactive ? () => onContinentClick(c.id) : undefined}
            onKeyDown={
              interactive
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onContinentClick(c.id);
                    }
                  }
                : undefined
            }
          >
            <path
              d={CONTINENT_SHAPES[c.id]}
              fill={c.color}
              stroke={lk.stroke}
              strokeWidth={lk.strokeWidth}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        );
      })}

      {/* names / "?" drawn on top of every shape */}
      {CONTINENTS.map((c) => {
        const lk = look(c.id, state);
        const [x, y] = CONTINENT_LABELS[c.id];
        if (showLabels) {
          return (
            <g
              key={c.id}
              opacity={
                lk.active || !(highlightId || correctId || wrongId) ? 1 : 0.7
              }
            >
              <Label x={x} y={y} size={22}>
                {c.shortName ?? c.name}
              </Label>
            </g>
          );
        }
        return lk.active ? (
          <Label key={c.id} x={x} y={y} size={40}>
            ?
          </Label>
        ) : null;
      })}
    </svg>
  );
}
