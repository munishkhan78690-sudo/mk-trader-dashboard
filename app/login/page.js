"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/SessionContext";

const C = {
  bg: "#0A0E13", surface: "#121820", surface2: "#1A222C", border: "#232C38",
  text: "#EAEEF3", textMuted: "#8291A3", textFaint: "#4B5563", cyan: "#29D3C6",
};

function Field({ type = "text", placeholder, value, onChange }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        width: "100%", background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8,
        padding: "12px 14px", color: C.text, fontSize: 13.5, outline: "none", fontFamily: "'Inter',sans-serif",
        marginBottom: 12, boxSizing: "border-box",
      }}
    />
  );
}

function Button({ children, onClick, full = true }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: full ? "100%" : "auto", background: C.cyan, color: "#0A0E13", border: "none",
        borderRadius: 8, padding: "12px 16px", fontSize: 13.5, fontWeight: 700, cursor: "pointer",
        fontFamily: "'Space Grotesk',sans-serif",
      }}
    >
      {children}
    </button>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { session, ready, login } = useSession();
  const [view, setView] = useState("login");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");

  useEffect(() => {
    if (ready && session) router.replace("/dashboard");
  }, [ready, session, router]);

  const finishLogin = () => {
    login(email || "trader@example.com");
    router.push("/dashboard");
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 380 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28, justifyContent: "center" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: C.cyan, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#0A0E13", fontFamily: "'Space Grotesk',sans-serif" }}>M</div>
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, color: C.text, fontSize: 16 }}>MK TRADER PRO</span>
        </div>

        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 26 }}>
          {view === "login" && (
            <>
              <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 19, color: C.text, margin: "0 0 4px" }}>Log in</h1>
              <p style={{ fontSize: 12.5, color: C.textMuted, margin: "0 0 20px" }}>Welcome back to MK Trader Pro.</p>
              <Field type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Field type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
              <div style={{ textAlign: "right", marginBottom: 16 }}>
                <button onClick={() => setView("forgot")} style={{ background: "none", border: "none", color: C.cyan, fontSize: 12, cursor: "pointer" }}>Forgot password?</button>
              </div>
              <Button onClick={finishLogin}>Log in →</Button>
              <p style={{ fontSize: 12.5, color: C.textMuted, textAlign: "center", marginTop: 18 }}>
                New here?{" "}
                <button onClick={() => setView("signup")} style={{ background: "none", border: "none", color: C.cyan, cursor: "pointer", fontSize: 12.5 }}>Create an account</button>
              </p>
            </>
          )}

          {view === "signup" && (
            <>
              <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 19, color: C.text, margin: "0 0 4px" }}>Create account</h1>
              <p style={{ fontSize: 12.5, color: C.textMuted, margin: "0 0 20px" }}>Start in Demo mode — no card required.</p>
              <Field placeholder="Full name" value="" onChange={() => {}} />
              <Field type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Field type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
              <Button onClick={() => setView("otp")}>Create account →</Button>
              <p style={{ fontSize: 12.5, color: C.textMuted, textAlign: "center", marginTop: 18 }}>
                <button onClick={() => setView("login")} style={{ background: "none", border: "none", color: C.cyan, cursor: "pointer", fontSize: 12.5 }}>← Back to login</button>
              </p>
            </>
          )}

          {view === "forgot" && (
            <>
              <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 19, color: C.text, margin: "0 0 4px" }}>Reset password</h1>
              <p style={{ fontSize: 12.5, color: C.textMuted, margin: "0 0 20px" }}>We'll email you a reset link.</p>
              <Field type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Button onClick={() => setView("login")}>Send reset link</Button>
            </>
          )}

          {view === "otp" && (
            <>
              <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 19, color: C.text, margin: "0 0 4px" }}>Verify it's you</h1>
              <p style={{ fontSize: 12.5, color: C.textMuted, margin: "0 0 20px" }}>Enter the 6-digit code we sent to your email.</p>
              <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <input key={i} maxLength={1} style={{ width: 40, height: 46, textAlign: "center", background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 16, outline: "none" }} />
                ))}
              </div>
              <Button onClick={finishLogin}>Verify &amp; continue</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
