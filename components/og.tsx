import { ImageResponse } from "next/og";

// Pembangkit gambar raster (PNG) untuk ikon & Open Graph — dirender Next
// saat runtime dari JSX, jadi tidak ada file biner yang perlu masuk repo.
export function logoMark(size: number) {
  const dot = size * 0.19;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#2563EB", borderRadius: size * 0.22, position: "relative" }}>
      <div style={{ position: "absolute", left: size * 0.485, top: size * 0.16, width: size * 0.03, height: size * 0.68, backgroundColor: "#93C5FD", borderRadius: size * 0.02, display: "flex" }} />
      <div style={{ position: "absolute", left: size * 0.5 - dot / 2, top: size * 0.27 - dot / 2, width: dot, height: dot, backgroundColor: "#FFFFFF", borderRadius: "50%", display: "flex" }} />
      <div style={{ position: "absolute", left: size * 0.5 - dot / 2, top: size * 0.5 - dot / 2, width: dot, height: dot, backgroundColor: "#BFDBFE", borderRadius: "50%", display: "flex" }} />
      <div style={{ position: "absolute", left: size * 0.5 - dot / 2, top: size * 0.73 - dot / 2, width: dot, height: dot, backgroundColor: "#FFFFFF", borderRadius: "50%", display: "flex" }} />
    </div>
  );
}

export function ogResponse(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", backgroundColor: "#0B1220", padding: "72px", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "56px" }}>
          <div style={{ width: "96px", height: "96px", display: "flex" }}>{logoMark(96)}</div>
          <div style={{ display: "flex", fontSize: "44px", fontWeight: 700, color: "#E5EAF5" }}>
            Timeline<span style={{ color: "#60A5FA" }}>IT</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: "62px", fontWeight: 700, color: "#FFFFFF", lineHeight: 1.15 }}>{title}</div>
        <div style={{ display: "flex", fontSize: "29px", color: "#94A3C0", marginTop: "26px", lineHeight: 1.45 }}>{subtitle}</div>
        <div style={{ position: "absolute", left: "72px", right: "72px", bottom: "96px", height: "4px", backgroundColor: "#24304D", display: "flex" }} />
        <div style={{ position: "absolute", left: "168px", bottom: "86px", width: "24px", height: "24px", borderRadius: "50%", backgroundColor: "#7C3AED", display: "flex" }} />
        <div style={{ position: "absolute", left: "418px", bottom: "86px", width: "24px", height: "24px", borderRadius: "50%", backgroundColor: "#2563EB", display: "flex" }} />
        <div style={{ position: "absolute", left: "668px", bottom: "86px", width: "24px", height: "24px", borderRadius: "50%", backgroundColor: "#059669", display: "flex" }} />
        <div style={{ position: "absolute", left: "918px", bottom: "86px", width: "24px", height: "24px", borderRadius: "50%", backgroundColor: "#D97706", display: "flex" }} />
        <div style={{ position: "absolute", left: "72px", bottom: "44px", fontSize: "23px", color: "#64748B", display: "flex" }}>timeline.yogalab.my.id</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
