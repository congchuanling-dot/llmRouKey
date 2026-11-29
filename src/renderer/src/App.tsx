import { useEffect, useState, type CSSProperties } from "react";

type TabKey = "status" | "config" | "stats";

const TABS: { key: TabKey; label: string }[] = [
  { key: "status", label: "状态" },
  { key: "config", label: "配置" },
  { key: "stats", label: "统计" },
];

const shell: CSSProperties = { display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif" };
const sidebar: CSSProperties = {
  width: 168,
  background: "#1f2430",
  color: "#e6e8ee",
  display: "flex",
  flexDirection: "column",
  padding: "16px 0",
};
const brand: CSSProperties = { fontSize: 18, fontWeight: 600, padding: "0 20px 20px", letterSpacing: 0.5 };
const nav: CSSProperties = { display: "flex", flexDirection: "column", gap: 4 };
const navItem = (active: boolean): CSSProperties => ({
  display: "block",
  textAlign: "left",
  padding: "10px 20px",
  background: "transparent",
  border: "none",
  color: active ? "#fff" : "#9aa1ad",
  fontSize: 14,
  cursor: "pointer",
  borderLeft: active ? "3px solid #4f8cff" : "3px solid transparent",
});
const content: CSSProperties = { flex: 1, padding: 24, background: "#f5f6f8", overflow: "auto" };
const heading: CSSProperties = { margin: 0, fontSize: 20, fontWeight: 600, color: "#1a1a1a" };
const card: CSSProperties = {
  marginTop: 16,
  background: "#fff",
  border: "1px solid #e5e5e5",
  borderRadius: 8,
  padding: 16,
};
const cardTitle: CSSProperties = { margin: "0 0 8px", fontSize: 15, fontWeight: 600 };
const hint: CSSProperties = { margin: 0, color: "#888" };

function StatusPanel({ health }: { health: string }) {
  return (
    <>
      <h1 style={heading}>状态</h1>
      <section style={card}>
        <h2 style={cardTitle}>前后端连通</h2>
        <p style={{ margin: 0 }}>{health}</p>
      </section>
    </>
  );
}

function ConfigPanel() {
  return (
    <>
      <h1 style={heading}>配置</h1>
      <section style={card}>
        <h2 style={cardTitle}>Key 与模型</h2>
        <p style={hint}>占位：后续在这里填各家的 API Key、模型池和路由规则。</p>
      </section>
    </>
  );
}

function StatsPanel() {
  return (
    <>
      <h1 style={heading}>统计</h1>
      <section style={card}>
        <h2 style={cardTitle}>调用与成本</h2>
        <p style={hint}>占位：后续在这里展示调用量、token 消耗和成本。</p>
      </section>
    </>
  );
}

export default function App() {
  const [tab, setTab] = useState<TabKey>("status");
  const [health, setHealth] = useState("检测中...");

  useEffect(() => {
    window.api.health().then(setHealth).catch(() => setHealth("后端未连接"));
  }, []);

  return (
    <div style={shell}>
      <aside style={sidebar}>
        <div style={brand}>llmRouKey</div>
        <nav style={nav}>
          {TABS.map((t) => (
            <button key={t.key} style={navItem(t.key === tab)} onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </nav>
      </aside>
      <main style={content}>
        {tab === "status" && <StatusPanel health={health} />}
        {tab === "config" && <ConfigPanel />}
        {tab === "stats" && <StatsPanel />}
      </main>
    </div>
  );
}
