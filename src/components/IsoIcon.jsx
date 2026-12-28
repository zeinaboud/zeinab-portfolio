// Small isometric illustrations for the About cards, drawn as plain SVG.
const TOP = "var(--color-accent-light)";
const LEFT = "var(--color-accent)";
const RIGHT = "var(--color-accent-dark)";
const DARK = "var(--color-surface)";

// Projects a point on the ground plane (x, y) at height z to the screen
const project = (x, y, z = 0) =>
  [48 + (x - y) * 0.87, 52 + (x + y) * 0.5 - z].join(",");

const Face = ({ points, ...props }) => (
  <polygon points={points.map((p) => project(...p)).join(" ")} {...props} />
);

// A flat rectangle lying at height z
const Plate = ({ x, y, w, d, z, ...props }) => (
  <Face
    points={[[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]}
    {...props}
  />
);

const Box = ({ x, y, w, d, z, h }) => {
  const t = z + h;
  const x1 = x + w;
  const y1 = y + d;
  return (
    <>
      <Face points={[[x, y1, t], [x1, y1, t], [x1, y1, z], [x, y1, z]]} fill={LEFT} />
      <Face points={[[x1, y, t], [x1, y1, t], [x1, y1, z], [x1, y, z]]} fill={RIGHT} />
      <Plate x={x} y={y} w={w} d={d} z={t} fill={TOP} />
    </>
  );
};

const icons = {
  frontend: (
    <>
      <Box x={-22} y={-22} w={44} d={44} z={-14} h={6} />
      <Box x={-22} y={-22} w={44} d={44} z={10} h={4} />
      <Plate x={-22} y={-22} w={44} d={9} z={14} fill={LEFT} />
      <Plate x={-18} y={-8} w={12} d={26} z={14} fill={LEFT} />
      <Plate x={-1} y={-8} w={19} d={14} z={14} fill={RIGHT} />
      <Plate x={-1} y={10} w={19} d={8} z={14} fill={LEFT} />
    </>
  ),
  backend: (
    <>
      {[-18, 0, 18].map((z) => (
        <g key={z}>
          <Box x={-20} y={-20} w={40} d={40} z={z} h={11} />
          <Face
            points={[[-15, 20, z + 7], [3, 20, z + 7], [3, 20, z + 4], [-15, 20, z + 4]]}
            fill={DARK}
          />
          <Face
            points={[[11, 20, z + 7.5], [15, 20, z + 7.5], [15, 20, z + 3.5], [11, 20, z + 3.5]]}
            fill="#ffffff"
          />
        </g>
      ))}
    </>
  ),
  database: (
    <>
      <defs>
        <linearGradient id="iso-cylinder">
          <stop offset="0" stopColor={LEFT} />
          <stop offset="1" stopColor={RIGHT} />
        </linearGradient>
      </defs>
      {[60, 41, 22].map((y) => (
        <g key={y}>
          <path
            d={`M18 ${y}v14a30 13 0 0 0 60 0v-14z`}
            fill="url(#iso-cylinder)"
          />
          <ellipse cx="48" cy={y} rx="30" ry="13" fill={TOP} />
        </g>
      ))}
    </>
  ),
  payments: (
    <>
      <Box x={-29} y={-18} w={58} d={36} z={-14} h={4} />
      <Box x={-29} y={-18} w={58} d={36} z={8} h={4} />
      <Plate x={-29} y={-12} w={58} d={8} z={12} fill={RIGHT} />
      <Plate x={-23} y={3} w={12} d={9} z={12} fill={LEFT} />
      <Plate x={6} y={8} w={17} d={4} z={12} fill={LEFT} />
    </>
  ),
};

const IsoIcon = ({ name, className }) => (
  <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
    {icons[name]}
  </svg>
);

export default IsoIcon;
