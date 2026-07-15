"use client";

import { useRouter } from "next/navigation";
import { useSession } from "@/lib/SessionContext";

const C = { surface: "#121820", border: "#232C38", text: "#EAEEF3", textMuted: "#8291A3", cyan: "#29D3C6", amber: "#FF9F43" };

function ModeCard({ tone, title, desc, cta, footnote, onClick }) {
  const accent = tone === "live" ? C.amber : C.cyan;
  return (
    <div
      onClick={onClick}
      style={{
        flex: 1, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 26,
        cursor: "pointer", minWidth: 240,
      }}
    >
      <div style={{ width: 46, height: 46, borderRadius: 12, background: `${accent}1A`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, fontSize: 20, color: accent }}>
        {tone === "live" ? "⚡" : "▶"}
      </div>
      <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 19, color: C.text, margin: "0 0 8px" }}>{title}</h3>
      <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, margin: "0 0 20px" }}>{desc}</p>
      <button
        style={{ width: "100%", background: accent, color: "#0A0E13", border: "none", borderRadius: 8, padding: "11px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif" }}
      >
        {cta} →
      </button>
      <p style={{ fontSize: 11, color: tone === "live" ? C.amber : "#4B5563", textAlign: "center", marginTop: 8 }}>{footnote}</p>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { session } = useSession();

  return (
    <div className="page-root" style={{ padding: "40px 24px", maxWidth: 760, margin: "0 auto", width: "100%" }}>
      <span style={{ fontSize: 11, letterSpacing: ".04em", color: "#4B5563", fontFamily: "'JetBrains Mono',monospace", textTransform: "uppercase" }}>Choose a mode</span>
      <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, color: C.text, margin: "8px 0 28px" }}>
        Where do you want to trade today, {session?.email?.split("@")[0] || "trader"}?
      </h1>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <ModeCard
          tone="demo"
          title="Demo"
          desc="Build strategies in the Pine Script editor, backtest against historical data, and forward-test with a virtual balance — zero risk."
          cta="Enter Demo mode"
          footnote="Virtual balance · no broker required"
          onClick={() => router.push("/demo/strategy-builder")}
        />
        <ModeCard
          tone="live"
          title="Live"
          desc="Connect your Delta Exchange account and run an already-tested strategy with real capital and real-time execution."
          cta="Enter Live mode"
          footnote="Real funds at risk · requires broker connection"
          onClick={() => router.push("/live/trading")}
        />
      </div>
    </div>
  );
}
