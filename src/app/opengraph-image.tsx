import { ImageResponse } from "next/og";

export const alt =
  "Julhan A Malik - Jasa Website Premium, Web Sekolah, Coffee Shop & Aplikasi Mobile Flutter";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000519",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(7, 223, 255, 0.18), transparent 45%), radial-gradient(circle at 15% 85%, rgba(0, 127, 161, 0.22), transparent 50%)",
          padding: "56px 64px",
          color: "#ffffff",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Outer architectural dashed frame */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1px dashed rgba(255, 255, 255, 0.16)",
            display: "flex",
          }}
        />

        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#020c24",
                border: "1px solid rgba(7, 223, 255, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              J<span style={{ color: "#07DFFF" }}>.</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                Julhan A Malik
              </span>
              <span style={{ fontSize: "13px", color: "#a1a1aa" }}>
                julhan.my.id • Software Engineer
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              backgroundColor: "rgba(0, 127, 161, 0.2)",
              border: "1px solid rgba(7, 223, 255, 0.35)",
              fontSize: "14px",
              fontWeight: 600,
              color: "#07DFFF",
            }}
          >
            Available for Projects
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            zIndex: 1,
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Jasa Website Premium &amp;</span>
            <span style={{ color: "#07DFFF" }}>Aplikasi Mobile Siap Scale-Up.</span>
          </div>

          <div
            style={{
              fontSize: "21px",
              color: "#a1a1aa",
              lineHeight: 1.45,
              maxWidth: "860px",
            }}
          >
            Website Bisnis, Coffee Shop (E-Menu QR &amp; QRIS), Sistem Sekolah,
            Toko Online &amp; Aplikasi Android/iOS Flutter berstandar industri.
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "22px",
            borderTop: "1px dashed rgba(255, 255, 255, 0.18)",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", gap: "12px", fontSize: "14px", color: "#d4d4d8" }}>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              Next.js &amp; TypeScript
            </span>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              Flutter Mobile
            </span>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              PostgreSQL &amp; Prisma
            </span>
          </div>

          <div style={{ fontSize: "15px", color: "#07DFFF", fontWeight: 600 }}>
            Sukabumi, Indonesia • 100% Hak Milik Source Code
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
