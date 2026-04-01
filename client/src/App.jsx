import { useState, useEffect, useRef } from "react";

const API_URL = "https://security-grader-server.up.railway.app/api/grade";

const FAMOUS_SITES = [
  { label: "google.com", url: "google.com" },
  { label: "twitter.com", url: "twitter.com" },
  { label: "reddit.com", url: "reddit.com" },
  { label: "github.com", url: "github.com" },
  { label: "facebook.com", url: "facebook.com" },
  { label: "amazon.com", url: "amazon.com" },
  { label: "netflix.com", url: "netflix.com" },
];

const gradeColor = (grade) => {
  if (grade === "A+" || grade === "A") return "#22c55e";
  if (grade === "B") return "#3b82f6";
  if (grade === "C") return "#eab308";
  if (grade === "D") return "#f97316";
  return "#ef4444";
};

const gradeBg = (grade) => {
  if (grade === "A+" || grade === "A") return "rgba(34,197,94,0.08)";
  if (grade === "B") return "rgba(59,130,246,0.08)";
  if (grade === "C") return "rgba(234,179,8,0.08)";
  if (grade === "D") return "rgba(249,115,22,0.08)";
  return "rgba(239,68,68,0.08)";
};

function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (target === 0) return;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return value;
}

function ScoreBar({ points, maxPoints, present }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    setTimeout(() => setWidth(present ? 100 : 0), 100);
  }, [present]);
  return (
    <div style={{ height: 3, background: "rgba(255,255,255,0.07)", borderRadius: 99, marginTop: 12, overflow: "hidden" }}>
      <div style={{
        height: "100%",
        width: `${width}%`,
        background: present ? "#22c55e" : "#ef4444",
        borderRadius: 99,
        transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)",
      }} />
    </div>
  );
}

function HeaderCard({ item, index }) {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setTimeout(() => setVisible(true), index * 80);
  }, [index]);

  const copyFix = () => {
    navigator.clipboard.writeText(item.fix);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 16,
      padding: "20px 24px",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(16px)",
      transition: "opacity 0.5s ease, transform 0.5s ease",
      borderLeft: `3px solid ${item.present ? "#22c55e" : "#ef4444"}`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9", fontFamily: "'IBM Plex Mono', monospace" }}>
              {item.header}
            </span>
            <span style={{
              fontSize: 11,
              padding: "2px 10px",
              borderRadius: 99,
              fontWeight: 600,
              background: item.present ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)",
              color: item.present ? "#4ade80" : "#f87171",
              border: `1px solid ${item.present ? "rgba(34,197,94,0.25)" : "rgba(239,68,68,0.25)"}`,
            }}>
              {item.present ? "✓ Present" : "✗ Missing"}
            </span>
          </div>
          <p style={{ fontSize: 13, color: "#94a3b8", margin: 0, lineHeight: 1.6 }}>{item.description}</p>
        </div>
        <span style={{ fontSize: 13, color: "#475569", whiteSpace: "nowrap" }}>
          {item.points}/{item.maxPoints} pts
        </span>
      </div>

      {item.value && (
        <div style={{
          marginTop: 12,
          background: "rgba(0,0,0,0.3)",
          borderRadius: 8,
          padding: "8px 12px",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          color: "#64748b",
          wordBreak: "break-all",
          lineHeight: 1.6,
        }}>
          {item.value}
        </div>
      )}

      {!item.present && item.fix && (
        <div style={{
          marginTop: 12,
          background: "rgba(234,179,8,0.06)",
          border: "1px solid rgba(234,179,8,0.2)",
          borderRadius: 10,
          padding: "12px 14px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#fbbf24", letterSpacing: "0.05em" }}>💡 HOW TO FIX</span>
            <button onClick={copyFix} style={{
              background: "rgba(251,191,36,0.12)",
              border: "1px solid rgba(251,191,36,0.25)",
              color: "#fbbf24",
              fontSize: 11,
              padding: "3px 10px",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 600,
            }}>
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 12,
            color: "#fde68a",
            wordBreak: "break-all",
            lineHeight: 1.6,
          }}>
            {item.fix}
          </div>
        </div>
      )}

      <ScoreBar points={item.points} maxPoints={item.maxPoints} present={item.present} />
    </div>
  );
}

function ResultPanel({ result, label }) {
  const score = useCountUp(result.score);
  const color = gradeColor(result.grade);

  const copyReport = () => {
    const lines = [
      `Security Report: ${result.url}`,
      `Grade: ${result.grade} (${result.score}/100)`,
      ``,
      ...result.results.map(r => `${r.present ? "✓" : "✗"} ${r.header} — ${r.points}/${r.maxPoints} pts`),
    ];
    navigator.clipboard.writeText(lines.join("\n"));
  };

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      {label && (
        <p style={{ fontSize: 12, color: "#475569", marginBottom: 10, fontWeight: 600, letterSpacing: "0.08em" }}>
          {label}
        </p>
      )}
      <div style={{
        background: gradeBg(result.grade),
        border: `1px solid ${color}30`,
        borderRadius: 20,
        padding: "28px 24px",
        marginBottom: 16,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}>
        <p style={{ fontSize: 11, color: "#64748b", letterSpacing: "0.12em", fontWeight: 700, margin: 0 }}>OVERALL GRADE</p>
        <p style={{ fontSize: 80, fontWeight: 800, color, margin: 0, lineHeight: 1, fontFamily: "'Space Grotesk', sans-serif" }}>
          {result.grade}
        </p>
        <p style={{ fontSize: 14, color: "#64748b", margin: 0 }}>
          Score: <span style={{ color: "#f1f5f9", fontWeight: 600 }}>{score} / 100</span>
        </p>
        <p style={{ fontSize: 12, color: "#475569", margin: 0, wordBreak: "break-all", textAlign: "center" }}>{result.url}</p>
        <button onClick={copyReport} style={{
          marginTop: 8,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "#94a3b8",
          fontSize: 12,
          padding: "6px 16px",
          borderRadius: 8,
          cursor: "pointer",
          fontWeight: 500,
        }}>
          📋 Copy Report
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {result.results.map((item, i) => (
          <HeaderCard key={i} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [url, setUrl] = useState("");
  const [compareUrl, setCompareUrl] = useState("");
  const [compareMode, setCompareMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [compareResult, setCompareResult] = useState(null);
  const [error, setError] = useState(null);

  const fetchGrade = async (u) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: u }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    return data;
  };

  const handleSubmit = async (overrideUrl) => {
    const target = overrideUrl || url;
    if (!target.trim()) return;
    setLoading(true);
    setResult(null);
    setCompareResult(null);
    setError(null);
    try {
      const main = await fetchGrade(target);
      setResult(main);
      if (compareMode && compareUrl.trim()) {
        const comp = await fetchGrade(compareUrl);
        setCompareResult(comp);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === "Enter") handleSubmit(); };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080c14",
      color: "#f1f5f9",
      fontFamily: "'DM Sans', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Space+Grotesk:wght@700;800&family=IBM+Plex+Mono&display=swap" rel="stylesheet" />

      {/* Background glow */}
      <div style={{
        position: "fixed", top: "-20%", left: "50%", transform: "translateX(-50%)",
        width: 700, height: 700, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed", bottom: "-10%", right: "-10%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "60px 20px 80px" }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(99,102,241,0.1)",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: 99,
            padding: "5px 16px",
            fontSize: 12,
            color: "#a5b4fc",
            fontWeight: 600,
            letterSpacing: "0.08em",
            marginBottom: 20,
          }}>
            🔐 FREE SECURITY AUDIT TOOL
          </div>
          <h1 style={{
            fontSize: "clamp(36px, 6vw, 64px)",
            fontWeight: 800,
            fontFamily: "'Space Grotesk', sans-serif",
            margin: "0 0 16px",
            lineHeight: 1.1,
            background: "linear-gradient(135deg, #f1f5f9 0%, #94a3b8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Security Header Grader
          </h1>
          <p style={{ fontSize: 17, color: "#64748b", maxWidth: 520, margin: "0 auto 12px", lineHeight: 1.7 }}>
            73% of websites are missing at least one critical security header.
          </p>
          <p style={{ fontSize: 15, color: "#475569", maxWidth: 480, margin: "0 auto" }}>
            Enter any URL below to find out if yours is one of them — and how to fix it.
          </p>
        </div>

        {/* Famous sites */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          <span style={{ fontSize: 12, color: "#475569", alignSelf: "center" }}>Try:</span>
          {FAMOUS_SITES.map((s) => (
            <button key={s.url} onClick={() => { setUrl(s.url); handleSubmit(s.url); }} style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#94a3b8",
              fontSize: 13,
              padding: "5px 14px",
              borderRadius: 8,
              cursor: "pointer",
              fontFamily: "'IBM Plex Mono', monospace",
              transition: "all 0.15s",
            }}
              onMouseEnter={e => e.target.style.borderColor = "rgba(99,102,241,0.4)"}
              onMouseLeave={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ maxWidth: 640, margin: "0 auto 12px" }}>
          <div style={{ display: "flex", gap: 10 }}>
            <input
              type="text"
              placeholder="e.g. google.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKey}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: "14px 18px",
                color: "#f1f5f9",
                fontSize: 15,
                outline: "none",
                fontFamily: "'DM Sans', sans-serif",
                transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(99,102,241,0.6)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
            />
            <button onClick={() => handleSubmit()} disabled={loading} style={{
              background: loading ? "rgba(99,102,241,0.4)" : "rgba(99,102,241,1)",
              border: "none",
              borderRadius: 12,
              padding: "14px 28px",
              color: "#fff",
              fontSize: 15,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
              whiteSpace: "nowrap",
            }}>
              {loading ? "Checking..." : "Grade it →"}
            </button>
          </div>

          {/* Compare toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
            <button onClick={() => setCompareMode(!compareMode)} style={{
              background: "none",
              border: "none",
              color: compareMode ? "#a5b4fc" : "#475569",
              fontSize: 13,
              cursor: "pointer",
              padding: 0,
              fontFamily: "'DM Sans', sans-serif",
            }}>
              {compareMode ? "✓" : "+"} Compare two sites
            </button>
          </div>

          {compareMode && (
            <input
              type="text"
              placeholder="Second site e.g. twitter.com"
              value={compareUrl}
              onChange={(e) => setCompareUrl(e.target.value)}
              onKeyDown={handleKey}
              style={{
                width: "100%",
                marginTop: 10,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: "14px 18px",
                color: "#f1f5f9",
                fontSize: 15,
                outline: "none",
                fontFamily: "'DM Sans', sans-serif",
                boxSizing: "border-box",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(99,102,241,0.6)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
            />
          )}
        </div>

        {/* Error */}
        {error && (
          <div style={{
            maxWidth: 640, margin: "16px auto",
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: 12, padding: "14px 20px",
            color: "#fca5a5", fontSize: 14,
          }}>
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div style={{
            marginTop: 40,
            display: "flex",
            gap: 24,
            alignItems: "flex-start",
            flexWrap: "wrap",
          }}>
            <ResultPanel result={result} label={compareResult ? url : null} />
            {compareResult && (
              <ResultPanel result={compareResult} label={compareUrl} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}