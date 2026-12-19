/*
 * LM-Monogramm aus dem verbindlichen Master
 * brand/luma-labs/master/LuMaLabs_MASTER_Signet_Gradient.svg.
 * Seit 19.12.2026 «Zweiton»: L in Petrol, M in hellem Cyan (NEX-82).
 */
export const SIGNET_VIEWBOX = "120 140 780 745";

export const BRAND_COLORS = {
  cyanDark: "#00AFC2",
  cyan: "#00D7E6",
  cyanLight: "#00F0FF",
  graphite: "#071117",
  offWhite: "#F4F6F8",
};

/* Reihenfolge: L, dann M – jede Form mit ihrer eigenen Farbe. */
export const SIGNET_SHAPES = [
  {
    points:
      "138.250,154.500 229.250,242.250 229.250,785.000 473.000,785.000 554.250,869.500 138.250,869.500",
    fill: BRAND_COLORS.cyanDark,
  },
  {
    points:
      "333.250,356.000 557.500,573.750 794.750,278.000 882.500,278.000 882.500,869.500 794.750,869.500 794.750,434.000 564.000,668.000 333.250,450.250",
    fill: BRAND_COLORS.cyanLight,
  },
];

export function LumaSignet({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={SIGNET_VIEWBOX}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {SIGNET_SHAPES.map((shape) => (
        <polygon key={shape.points} points={shape.points} fill={shape.fill} />
      ))}
    </svg>
  );
}
