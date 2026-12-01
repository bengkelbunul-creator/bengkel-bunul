import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getSiteHost } from "@/lib/site";

export const alt =
  "Bengkel Mobil Bunul - Spesialis Servis & Perawatan Mobil Kota Malang";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const logoSrcPromise = readFile(
  join(process.cwd(), "public/images/logo-bengkel-bunul.png")
).then((buf) => `data:image/png;base64,${buf.toString("base64")}`);

export default async function Image() {
  const logoSrc = await logoSrcPromise;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #0a005d 0%, #1d1583 55%, #1e1b4b 100%)",
          color: "#ffffff",
          position: "relative",
        }}
      >
        {/* Top Accent Strip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            background: "#f99632",
            display: "flex",
          }}
        />

        {/* Header Row: Location Pill & Rating */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.12)",
              border: "1px solid rgba(255, 255, 255, 0.24)",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: "#ffdcc2",
            }}
          >
            BENGKEL MOBIL SPESIALIS • KOTA MALANG
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              background: "rgba(249, 150, 50, 0.2)",
              border: "1px solid rgba(249, 150, 50, 0.55)",
              fontSize: 20,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#f99632">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>4.9 / 5.0 (500+ Ulasan Google)</span>
          </div>
        </div>

        {/* Main Content Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: 18,
            }}
          >
            <div
              style={{
                fontSize: 60,
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: -1,
                color: "#ffffff",
              }}
            >
              Bengkel Mobil Bunul
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 500,
                lineHeight: 1.4,
                color: "#e2dfff",
              }}
            >
              Perbaikan & Perawatan Mobil Standar Presisi Pabrikan dengan
              Estimasi Tertulis di Awal
            </div>
          </div>

          {/* Right Brand Card */}
          <div
            style={{
              width: 240,
              height: 240,
              borderRadius: 28,
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
              flexShrink: 0,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="Logo Bengkel Mobil Bunul"
              width={184}
              height={184}
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 22,
            borderTop: "1px solid rgba(255, 255, 255, 0.2)",
            fontSize: 20,
            fontWeight: 600,
            color: "#c7c3fe",
          }}
        >
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#25d366", fontWeight: 800 }}>•</span>
              Teknisi Bersertifikasi
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#25d366", fontWeight: 800 }}>•</span>
              Scanner OBD-2
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#25d366", fontWeight: 800 }}>•</span>
              Garansi 1.000 KM / 30 Hari
            </span>
          </div>
          <div style={{ color: "#f99632", fontWeight: 700 }}>
            {getSiteHost()}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
