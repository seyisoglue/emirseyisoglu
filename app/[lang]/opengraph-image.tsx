import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { isLang, t } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = profile.name;

export default async function OG({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: l } = await params;
  const lang = isLang(l) ? l : "en";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#142536", color: "#F4EFE6", padding: "72px 80px", fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, border: "1.5px solid #C4AD87", color: "#C4AD87", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, letterSpacing: 2 }}>ES</div>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#C4AD87", textTransform: "uppercase", fontFamily: "sans-serif" }}>{t(profile.title, lang).split(" · ")[0]}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 110, lineHeight: 1, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 40, color: "#C4AD87", fontStyle: "italic" }}>{t(profile.tagline, lang)}</div>
        </div>
        <div style={{ height: 2, width: 160, background: "#C4AD87" }} />
      </div>
    ),
    size
  );
}
