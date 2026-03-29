import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Tab favicon — BM monogram on warm amber, matches header mark. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #fffbeb 0%, #fde68a 42%, #f59e0b 100%)",
          border: "1px solid rgba(180, 83, 9, 0.22)",
          borderRadius: 8,
        }}
      >
        <span
          style={{
            fontSize: 16,
            fontWeight: 800,
            color: "#78350f",
            letterSpacing: "-0.05em",
            fontFamily: "ui-sans-serif, system-ui, sans-serif",
          }}
        >
          BM
        </span>
      </div>
    ),
    { ...size },
  );
}
