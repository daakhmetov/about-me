import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Dauren Akhmetov";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** The link preview card (Telegram, LinkedIn, etc.), one per language. */
export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(isLocale(lang) ? lang : "ru");
  const [display, body] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Literata-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Onest-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f9fafc",
          color: "#1b2233",
          fontFamily: "Onest",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, color: "#4e5a70" }}>
          <div style={{ width: 16, height: 16, borderRadius: 16, background: "#f2b632" }} />
          {dict.hero.status}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontFamily: "Literata", fontSize: 92, lineHeight: 1.05, letterSpacing: -2 }}>{dict.hero.name}</div>
          <div style={{ fontSize: 34, lineHeight: 1.4, color: "#4e5a70", maxWidth: 940 }}>{dict.meta.description}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 28 }}>
          {["VoxNote", "Receiptly", "GymLog"].map((p) => (
            <div key={p} style={{ display: "flex", padding: "10px 24px", borderRadius: 999, background: "#1f4f9e", color: "#fff" }}>
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Literata", data: display, weight: 600, style: "normal" },
        { name: "Onest", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
