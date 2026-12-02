import { formatArea, roomFloors, type Room } from "@/data/rooms";

/**
 * Floor plan of the rental rooms, drawn to scale from the owner-confirmed
 * floor areas (one grid square = 1 m). Rooms without exact wall lengths
 * (`widthM`/`depthM`) get an indicative 5:4 shape of the correct area — the
 * caption says so. Upper floors are drawn above lower ones, like a section
 * through the building. Pure server-rendered SVG, no JS.
 */

const WALL = "#5d6b52"; // --color-euca
const INK = "#414c39"; // --color-euca-deep
const FLOOR = "#f7f4ed"; // --color-paper
const GRID = "rgba(93, 107, 82, 0.16)";
const BRASS = "#82683f";
const ASPECT = 1.25; // width : depth when exact dimensions are unknown

const W = 400; // viewBox width — height is derived from the content
const MARGIN = 26;
const FLOOR_LABEL = 26; // band above each floor for its label
const FLOOR_GAP = 18;
const ROOM_GAP_M = 0.7; // metres between neighbouring rooms in a row
const SCALE_BAND = 26; // bottom band for the 1 m scale bar
const MAX_SCALE = 56; // px per metre — keeps a single room from ballooning

const STATUS: Record<Room["status"], string> = {
  available: "Available",
  let: "Let",
  waitlist: "Enquire",
  tbc: "",
};

function dims(r: Room) {
  if (r.widthM && r.depthM) return { w: r.widthM, d: r.depthM };
  return { w: Math.sqrt(r.sizeSqm * ASPECT), d: Math.sqrt(r.sizeSqm / ASPECT) };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function RoomShape({ room, x, y, w, d, s }: { room: Room; x: number; y: number; w: number; d: number; s: number }) {
  const wall = Math.min(7, Math.max(3, s * 0.11));
  const grid: React.ReactNode[] = [];
  for (let i = 1; i * s < w - 1; i++) {
    grid.push(<line key={`v${i}`} x1={r1(x + i * s)} y1={y} x2={r1(x + i * s)} y2={r1(y + d)} />);
  }
  for (let i = 1; i * s < d - 1; i++) {
    grid.push(<line key={`h${i}`} x1={x} y1={r1(y + i * s)} x2={r1(x + w)} y2={r1(y + i * s)} />);
  }

  // Window centred on the top wall (every room has natural light).
  const winLen = Math.min(w * 0.46, s * 1.7);
  const wx = x + (w - winLen) / 2;
  // Door near the bottom-left corner, swinging inwards.
  const doorLen = Math.min(s * 0.85, w * 0.3);
  const dx = x + Math.max(s * 0.3, wall * 2);

  const nameSize = Math.min(24, Math.max(13, s * 0.4));
  const areaSize = Math.max(10.5, nameSize * 0.7);
  const statusSize = Math.max(8.5, nameSize * 0.48);
  const showStatus = s >= 30 && STATUS[room.status];
  const cx = x + w / 2;
  const cy = y + d / 2 + (showStatus ? -statusSize * 0.6 : 0);

  return (
    <g>
      <rect x={x} y={y} width={w} height={d} fill={FLOOR} />
      <g stroke={GRID} strokeWidth={1}>{grid}</g>
      <rect x={x} y={y} width={w} height={d} fill="none" stroke={WALL} strokeWidth={wall} />
      {/* window */}
      <line x1={wx} y1={y} x2={wx + winLen} y2={y} stroke={FLOOR} strokeWidth={wall + 1} />
      <line x1={wx} y1={y - wall / 3} x2={wx + winLen} y2={y - wall / 3} stroke={WALL} strokeWidth={1.2} />
      <line x1={wx} y1={y + wall / 3} x2={wx + winLen} y2={y + wall / 3} stroke={WALL} strokeWidth={1.2} />
      {/* door + swing */}
      <line x1={dx} y1={y + d} x2={dx + doorLen} y2={y + d} stroke={FLOOR} strokeWidth={wall + 1} />
      <line x1={dx} y1={y + d} x2={dx} y2={y + d - doorLen} stroke={WALL} strokeWidth={1.6} />
      <path
        d={`M ${r1(dx)} ${r1(y + d - doorLen)} A ${r1(doorLen)} ${r1(doorLen)} 0 0 1 ${r1(dx + doorLen)} ${r1(y + d)}`}
        fill="none"
        stroke={WALL}
        strokeWidth={1}
        strokeDasharray="3 3"
      />
      {/* labels */}
      <text
        x={cx}
        y={cy - areaSize * 0.35}
        textAnchor="middle"
        fill={INK}
        style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: nameSize, fontWeight: 600 }}
      >
        {room.name}
      </text>
      <text
        x={cx}
        y={cy + areaSize * 1.05}
        textAnchor="middle"
        fill={INK}
        style={{ fontFamily: "var(--font-jost), system-ui, sans-serif", fontSize: areaSize }}
      >
        {formatArea(room.sizeSqm)}
      </text>
      {showStatus && (
        <text
          x={cx}
          y={cy + areaSize * 1.05 + statusSize * 1.9}
          textAnchor="middle"
          fill={room.status === "available" ? BRASS : WALL}
          style={{
            fontFamily: "var(--font-jost), system-ui, sans-serif",
            fontSize: statusSize,
            letterSpacing: "0.16em",
          }}
        >
          {STATUS[room.status].toUpperCase()}
        </text>
      )}
    </g>
  );
}

export function RoomPlan({
  rooms,
  fitTo,
  maxScale = MAX_SCALE,
  className = "",
}: {
  rooms: Room[];
  /**
   * Single-room plans shown side by side (room cards): size the drawing as if
   * each of these rooms had to fit, so every card shares one scale and one
   * height and the size difference between rooms stays visible.
   */
  fitTo?: Room[];
  maxScale?: number;
  className?: string;
}) {
  const fitDims = (fitTo ?? []).map(dims);
  const fitW = Math.max(0, ...fitDims.map((d) => d.w));
  const fitD = Math.max(0, ...fitDims.map((d) => d.d));
  // Top floor first: the drawing reads like the building itself.
  const floors = roomFloors(rooms).reverse();
  const rows = floors.map((f) => {
    const ds = f.rooms.map(dims);
    return {
      ...f,
      ds,
      wM: Math.max(fitW, ds.reduce((t, d) => t + d.w, 0) + ROOM_GAP_M * (ds.length - 1)),
      dM: Math.max(fitD, ...ds.map((d) => d.d)),
    };
  });

  const s = Math.min(maxScale, (W - 2 * MARGIN) / Math.max(...rows.map((r) => r.wM)));
  const H = Math.round(
    2 * MARGIN +
      rows.reduce((t, r) => t + r.dM * s, 0) +
      rows.length * FLOOR_LABEL +
      (rows.length - 1) * FLOOR_GAP +
      SCALE_BAND,
  );

  // Layout pass (plain loops, before rendering): row tops and room x positions.
  const layout: { x0: number; labelY: number; top: number; xs: number[] }[] = [];
  for (let i = 0, y = MARGIN; i < rows.length; i++) {
    const row = rows[i];
    const contentW = row.ds.reduce((t, d) => t + d.w, 0) + ROOM_GAP_M * (row.ds.length - 1);
    const x0 = (W - contentW * s) / 2;
    const xs: number[] = [];
    for (let j = 0, x = x0; j < row.ds.length; j++) {
      xs.push(x);
      x += (row.ds[j].w + ROOM_GAP_M) * s;
    }
    layout.push({ x0, labelY: y + 14, top: y + FLOOR_LABEL, xs });
    y += FLOOR_LABEL + row.dM * s + FLOOR_GAP;
  }

  const drawn = rows.map((row, ri) => {
    const { x0, labelY, top, xs } = layout[ri];
    const shapes = row.rooms.map((room, i) => {
      const w = row.ds[i].w * s;
      const d = row.ds[i].d * s;
      return (
        <RoomShape key={room.id} room={room} x={r1(xs[i])} y={r1(top + (row.dM * s - d))} w={r1(w)} d={r1(d)} s={s} />
      );
    });
    return (
      <g key={row.floor}>
        <text
          x={r1(x0)}
          y={r1(labelY)}
          fill={WALL}
          style={{
            fontFamily: "var(--font-jost), system-ui, sans-serif",
            fontSize: 10.5,
            letterSpacing: "0.2em",
          }}
        >
          {row.floor.toUpperCase()}
        </text>
        {shapes}
      </g>
    );
  });

  // 1 m scale bar, bottom right
  const sbY = H - MARGIN - SCALE_BAND + 16;
  const sbX2 = W - MARGIN;
  const sbX1 = sbX2 - s;

  const exact = rooms.every((r) => r.widthM && r.depthM);
  const summary = rooms
    .map((r) => `${r.name}, ${formatArea(r.sizeSqm)}, ${r.floor.toLowerCase()}`)
    .join("; ");

  return (
    <figure className={`border border-euca/20 bg-sand ${className}`}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label={`Floor plan drawn to scale: ${summary}. ${rooms.length > 1 ? "Every room has" : "The room has"} natural light.`}
      >
        {drawn}
        <g stroke={WALL} strokeWidth={1.2}>
          <line x1={r1(sbX1)} y1={sbY} x2={sbX2} y2={sbY} />
          <line x1={r1(sbX1)} y1={sbY - 4} x2={r1(sbX1)} y2={sbY + 4} />
          <line x1={sbX2} y1={sbY - 4} x2={sbX2} y2={sbY + 4} />
        </g>
        <text
          x={r1(sbX1 - 6)}
          y={sbY + 3.5}
          textAnchor="end"
          fill={WALL}
          style={{ fontFamily: "var(--font-jost), system-ui, sans-serif", fontSize: 10 }}
        >
          1 m
        </text>
      </svg>
      <figcaption className="border-t border-euca/15 px-4 py-2.5 text-xs text-euca-deep">
        {exact
          ? "Floor plan drawn to scale · one square = 1 m"
          : "Floor areas to scale · one square = 1 m · room shapes indicative"}
      </figcaption>
    </figure>
  );
}
