import { ImageResponse } from "next/og";
import { BRAND_COLORS, SIGNET_SHAPES, SIGNET_VIEWBOX } from "@/components/brand/LumaSignet";

/*
 * Homescreen-Symbol fuer iPhone/iPad (PNG, beim Build erzeugt).
 */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND_COLORS.graphite,
        }}
      >
        <svg width="124" height="118" viewBox={SIGNET_VIEWBOX}>
          {SIGNET_SHAPES.map((shape) => (
            <polygon key={shape.points} points={shape.points} fill={shape.fill} />
          ))}
        </svg>
      </div>
    ),
    size
  );
}
