/**
 * Unified Transportation Distribution Platform
 * منصة توزيع النقل الموحدة
 *
 * Enterprise-grade React showcase for executive presentation.
 * All modules, Arabic RTL, dark/light mode, interactive charts.
 *
 * Architecture: Single-file monolith for artifact delivery.
 * Production refactor: split per /src folder structure in docs below.
 */

import {
  useState,
  useEffect,
  useRef,
  useContext,
  createContext,
  useCallback,
} from "react";

// ─── Theme Context ────────────────────────────────────────────────────────────
const ThemeCtx = createContext({ dark: true, toggle: () => {} });

// ─── Recharts ────────────────────────────────────────────────────────────────
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
  Legend,
} from "recharts";

// ─── Import components

import { CallCenterModule } from "./components/CallCenterModule";
// ═══════════════════════════════════════════════════════════════════
// DATA LAYER — Simulated enterprise data
// ═══════════════════════════════════════════════════════════════════

const MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

const revenueData = MONTHS.map((m, i) => ({
  name: m,
  aviation: 420000 + Math.sin(i * 0.8) * 80000 + i * 15000,
  trains: 280000 + Math.cos(i * 0.7) * 40000 + i * 8000,
  buses: 190000 + Math.sin(i * 1.1) * 30000 + i * 5000,
  sleeping: 95000 + Math.cos(i * 0.9) * 15000 + i * 3000,
}));

const occupancyData = MONTHS.map((m, i) => ({
  name: m,
  value: 68 + Math.sin(i * 0.9) * 12 + (i > 5 ? 8 : 0),
}));

const channelData = [
  { name: "تطبيق الجوال", value: 38, color: "#3b82f6" },
  { name: "الموقع الإلكتروني", value: 27, color: "#8b5cf6" },
  { name: "الوكلاء", value: 19, color: "#10b981" },
  { name: "خدمة الهاتف", value: 10, color: "#f59e0b" },
  { name: "API", value: 6, color: "#ef4444" },
];

const companies = {
  aviation: [
    {
      id: "egyptair",
      name: "EgyptAir",
      tickets: 14820,
      revenue: 8420000,
      occ: 78,
      cancel: 3.2,
      active: 1240,
      flights: 48,
      delay: 12,
      commit: 96.4,
    },
    {
      id: "aircairo",
      name: "Air Cairo",
      tickets: 9340,
      revenue: 4210000,
      occ: 71,
      cancel: 4.1,
      active: 820,
      flights: 31,
      delay: 18,
      commit: 93.1,
    },
    {
      id: "nileair",
      name: "Nile Air",
      tickets: 6120,
      revenue: 2890000,
      occ: 65,
      cancel: 5.3,
      active: 540,
      flights: 22,
      delay: 24,
      commit: 89.7,
    },
    {
      id: "flynas",
      name: "Flynas",
      tickets: 4380,
      revenue: 1960000,
      occ: 60,
      cancel: 6.1,
      active: 390,
      flights: 16,
      delay: 31,
      commit: 86.2,
    },
  ],
  trains: [
    {
      id: "enr",
      name: "الهيئة القومية لسكك حديد مصر",
      tickets: 28400,
      revenue: 3210000,
      occ: 82,
      cancel: 2.1,
      active: 3840,
      flights: 124,
      delay: 8,
      commit: 97.8,
    },
    {
      id: "vip",
      name: "قطارات VIP",
      tickets: 4820,
      revenue: 1840000,
      occ: 69,
      cancel: 3.8,
      active: 620,
      flights: 18,
      delay: 14,
      commit: 94.2,
    },
    {
      id: "talgo",
      name: "قطارات تالجو",
      tickets: 3640,
      revenue: 2190000,
      occ: 74,
      cancel: 2.9,
      active: 480,
      flights: 12,
      delay: 11,
      commit: 95.8,
    },
  ],
  sleeping: [
    {
      id: "watania",
      name: "Watania Sleeping Trains",
      tickets: 6280,
      revenue: 2840000,
      occ: 88,
      cancel: 1.4,
      active: 820,
      flights: 14,
      delay: 6,
      commit: 98.9,
    },
    {
      id: "abela",
      name: "Abela Egypt",
      tickets: 4190,
      revenue: 1920000,
      occ: 83,
      cancel: 1.9,
      active: 540,
      flights: 10,
      delay: 9,
      commit: 97.4,
    },
  ],
  buses: [
    {
      id: "gobus",
      name: "Go Bus",
      tickets: 18420,
      revenue: 1840000,
      occ: 76,
      cancel: 4.2,
      active: 2100,
      flights: 84,
      delay: 22,
      commit: 91.3,
    },
    {
      id: "bluebus",
      name: "Blue Bus",
      tickets: 12840,
      revenue: 1280000,
      occ: 71,
      cancel: 5.1,
      active: 1480,
      flights: 62,
      delay: 28,
      commit: 88.7,
    },
    {
      id: "superjet",
      name: "SuperJet",
      tickets: 9240,
      revenue: 1040000,
      occ: 68,
      cancel: 5.8,
      active: 1080,
      flights: 48,
      delay: 34,
      commit: 86.1,
    },
    {
      id: "eastdelta",
      name: "East Delta",
      tickets: 7180,
      revenue: 718000,
      occ: 62,
      cancel: 6.4,
      active: 840,
      flights: 38,
      delay: 41,
      commit: 83.4,
    },
  ],
};

const complaints = Array.from({ length: 24 }, (_, i) => ({
  id: `CMP-${2024001 + i}`,
  client: [
    "أحمد محمد",
    "سارة عبدالله",
    "محمد علي",
    "فاطمة حسن",
    "عمر إبراهيم",
    "نور الدين",
    "ليلى أحمد",
    "كريم سامي",
  ][i % 8],
  company: ["EgyptAir", "Go Bus", "Watania", "ENR", "Air Cairo", "SuperJet"][
    i % 6
  ],
  type: [
    "تأخير الرحلات",
    "مشاكل الحجز",
    "مشاكل الدفع",
    "خدمة العملاء",
    "اقتراحات تطوير",
    "شكاوي تقنية",
  ][i % 6],
  priority: ["عالية", "متوسطة", "منخفضة"][i % 3],
  status: ["جديد", "قيد المراجعة", "قيد التنفيذ", "تم الحل", "مغلق"][i % 5],
  created: `${2024}-${String(Math.floor(i / 2) + 1).padStart(2, "0")}-${String((i % 28) + 1).padStart(2, "0")}`,
  assignee: ["محمد عمر", "نادية حسن", "عادل كمال", "هدى سليم"][i % 4],
}));

const agents = [
  {
    id: "fawry",
    name: "فوري",
    status: "active",
    commission: 2.5,
    credit: 500000,
    used: 312000,
    txns: 8420,
    volume: 4280000,
  },
  {
    id: "khales",
    name: "خالص",
    status: "active",
    commission: 2.2,
    credit: 350000,
    used: 198000,
    txns: 5840,
    volume: 2940000,
  },
  {
    id: "nbe",
    name: "البنك الأهلي المصري",
    status: "active",
    commission: 1.8,
    credit: 1000000,
    used: 642000,
    txns: 12480,
    volume: 7840000,
  },
  {
    id: "daman",
    name: "ضمان",
    status: "locked",
    commission: 2.0,
    credit: 200000,
    used: 0,
    txns: 0,
    volume: 0,
  },
];

const salesChannels = [
  {
    id: "app",
    name: "تطبيق الجوال",
    status: "active",
    load: 78,
    txns: 8420,
    revenue: 4210000,
    uptime: 99.94,
  },
  {
    id: "web",
    name: "الموقع الإلكتروني",
    status: "active",
    load: 54,
    txns: 6180,
    revenue: 3090000,
    uptime: 99.87,
  },
  {
    id: "voice",
    name: "خدمة الهاتف",
    status: "active",
    load: 32,
    txns: 2840,
    revenue: 1420000,
    uptime: 99.62,
  },
  {
    id: "api",
    name: "بوابة API",
    status: "active",
    load: 21,
    txns: 1640,
    revenue: 820000,
    uptime: 99.99,
  },
  {
    id: "agents",
    name: "شبكة الوكلاء",
    status: "active",
    load: 45,
    txns: 4280,
    revenue: 2140000,
    uptime: 98.4,
  },
];

// ═══════════════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════════════════════════════

const KpiCard = ({ label, value, sub, color = "#3b82f6", icon, trend }) => (
  <div
    style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 12,
      padding: "16px 20px",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: 3,
        height: "100%",
        background: color,
        borderRadius: "0 12px 12px 0",
      }}
    />
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 8,
      }}
    >
      <div>
        <div
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
            marginBottom: 6,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: -0.5,
          }}
        >
          {value}
        </div>
        {sub && (
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.4)",
              marginTop: 4,
            }}
          >
            {sub}
          </div>
        )}
      </div>
      <div style={{ fontSize: 24, opacity: 0.6 }}>{icon}</div>
    </div>
    {trend !== undefined && (
      <div
        style={{
          marginTop: 10,
          fontSize: 11,
          color: trend >= 0 ? "#10b981" : "#ef4444",
        }}
      >
        {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}% عن الشهر السابق
      </div>
    )}
  </div>
);

const SectionTitle = ({ title, sub }) => (
  <div style={{ marginBottom: 20 }}>
    <h2 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: 0 }}>
      {title}
    </h2>
    {sub && (
      <p
        style={{
          fontSize: 13,
          color: "rgba(255,255,255,0.4)",
          margin: "4px 0 0",
        }}
      >
        {sub}
      </p>
    )}
  </div>
);

const StatusBadge = ({ status }) => {
  const map = {
    active: ["#10b981", "#052e16", "نشط"],
    locked: ["#ef4444", "#450a0a", "محظور"],
    جديد: ["#3b82f6", "#172554", "جديد"],
    "قيد المراجعة": ["#f59e0b", "#451a03", "قيد المراجعة"],
    "قيد التنفيذ": ["#8b5cf6", "#2e1065", "قيد التنفيذ"],
    "تم الحل": ["#10b981", "#052e16", "تم الحل"],
    مغلق: ["#6b7280", "#111827", "مغلق"],
    عالية: ["#ef4444", "#450a0a", "عالية"],
    متوسطة: ["#f59e0b", "#451a03", "متوسطة"],
    منخفضة: ["#10b981", "#052e16", "منخفضة"],
  };
  const [fg, bg, label] = map[status] || ["#6b7280", "#111827", status];
  return (
    <span
      style={{
        background: bg,
        color: fg,
        border: `1px solid ${fg}30`,
        borderRadius: 6,
        padding: "2px 8px",
        fontSize: 11,
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  );
};

const TabBar = ({ tabs, active, onChange }) => (
  <div
    style={{
      display: "flex",
      gap: 4,
      background: "rgba(255,255,255,0.04)",
      borderRadius: 10,
      padding: 4,
      flexWrap: "wrap",
    }}
  >
    {tabs.map((t) => (
      <button
        key={t.id}
        onClick={() => onChange(t.id)}
        style={{
          padding: "7px 14px",
          borderRadius: 7,
          border: "none",
          cursor: "pointer",
          background: active === t.id ? "#3b82f6" : "transparent",
          color: active === t.id ? "#fff" : "rgba(255,255,255,0.5)",
          fontFamily: "inherit",
          fontSize: 13,
          fontWeight: active === t.id ? 600 : 400,
          transition: "all 0.15s",
        }}
      >
        {t.label}
      </button>
    ))}
  </div>
);

const DataTable = ({ cols, rows, rowKey }) => (
  <div style={{ overflowX: "auto" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
      <thead>
        <tr>
          {cols.map((c) => (
            <th
              key={c.key}
              style={{
                padding: "10px 12px",
                textAlign: "right",
                color: "rgba(255,255,255,0.4)",
                fontWeight: 500,
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                whiteSpace: "nowrap",
              }}
            >
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr
            key={r[rowKey] || i}
            style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
          >
            {cols.map((c) => (
              <td
                key={c.key}
                style={{
                  padding: "10px 12px",
                  color: "rgba(255,255,255,0.8)",
                  whiteSpace: "nowrap",
                }}
              >
                {c.render ? c.render(r[c.key], r) : r[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const fmt = (n) =>
  n >= 1000000
    ? `${(n / 1000000).toFixed(1)}م`
    : n >= 1000
      ? `${(n / 1000).toFixed(0)}ك`
      : String(n);
const fmtCurrency = (n) => `${fmt(n)} ج.م`;

// ═══════════════════════════════════════════════════════════════════
// MODULE 1: EXECUTIVE DASHBOARD
// ═══════════════════════════════════════════════════════════════════

const DashboardModule = () => {
  const totalRevenue = revenueData.reduce(
    (s, r) => s + r.aviation + r.trains + r.buses + r.sleeping,
    0,
  );
  const totalTickets = Object.values(companies)
    .flat()
    .reduce((s, c) => s + c.tickets, 0);

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="لوحة القيادة التنفيذية"
        sub="نظرة شاملة على أداء المنصة — مُحدَّث لحظياً"
      />

      {/* KPI Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <KpiCard
          label="إجمالي الإيرادات"
          value={fmtCurrency(totalRevenue)}
          sub="السنة الحالية"
          color="#3b82f6"
          icon="💰"
          trend={14.2}
        />
        <KpiCard
          label="إجمالي التذاكر"
          value={fmt(totalTickets)}
          sub="جميع القنوات"
          color="#10b981"
          icon="🎫"
          trend={9.8}
        />
        <KpiCard
          label="متوسط الإشغال"
          value="74.6%"
          sub="عبر جميع شركات النقل"
          color="#8b5cf6"
          icon="📊"
          trend={3.1}
        />
        <KpiCard
          label="معدل رضا العملاء"
          value="91.4%"
          sub="آخر 30 يوماً"
          color="#f59e0b"
          icon="⭐"
          trend={1.8}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
          marginBottom: 20,
        }}
      >
        {/* Revenue Chart */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 16,
            }}
          >
            الإيرادات الشهرية حسب قطاع النقل
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="gAv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gTr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gBu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.06)"
              />
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              />
              <YAxis
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}ك`}
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                }}
                labelStyle={{ color: "#fff" }}
                formatter={(v) => fmtCurrency(v)}
              />
              <Area
                type="monotone"
                dataKey="aviation"
                name="الطيران"
                stroke="#3b82f6"
                fill="url(#gAv)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="trains"
                name="القطارات"
                stroke="#10b981"
                fill="url(#gTr)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="buses"
                name="الأتوبيسات"
                stroke="#f59e0b"
                fill="url(#gBu)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Channel Pie */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 16,
            }}
          >
            أداء قنوات البيع
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={channelData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                nameKey="name"
              >
                {channelData.map((c, i) => (
                  <Cell key={i} fill={c.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                }}
                formatter={(v, n) => [`${v}%`, n]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {channelData.map((c) => (
              <div
                key={c.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: c.color,
                      display: "inline-block",
                    }}
                  />
                  <span
                    style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}
                  >
                    {c.name}
                  </span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: c.color }}>
                  {c.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Occupancy */}
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 14,
          padding: 20,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "rgba(255,255,255,0.7)",
            marginBottom: 16,
          }}
        >
          معدل الإشغال الشهري (%)
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={occupancyData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.06)"
            />
            <XAxis
              dataKey="name"
              tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{
                background: "#0f172a",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 8,
              }}
              formatter={(v) => [`${v.toFixed(1)}%`, "الإشغال"]}
            />
            <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 2: TRANSPORT COMPANIES
// ═══════════════════════════════════════════════════════════════════

const CompanyDashboard = ({ company }) => {
  const sparkData = Array.from({ length: 8 }, (_, i) => ({
    name: MONTHS[i + 4],
    rev: company.revenue * (0.7 + i * 0.05 + Math.sin(i) * 0.1),
    tickets: Math.floor(company.tickets * (0.7 + i * 0.04)),
  }));

  return (
    <div style={{ padding: "20px 24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <h3
            style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: 0 }}
          >
            {company.name}
          </h3>
          <p
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
              margin: "4px 0 0",
            }}
          >
            لوحة تحكم مُفصَّلة
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span
            style={{
              background: "#052e16",
              color: "#10b981",
              border: "1px solid #10b98130",
              borderRadius: 8,
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            ● نشط
          </span>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <KpiCard
          label="إجمالي التذاكر المباعة"
          value={fmt(company.tickets)}
          color="#3b82f6"
          icon="🎫"
        />
        <KpiCard
          label="الإيرادات"
          value={fmtCurrency(company.revenue)}
          color="#10b981"
          icon="💰"
        />
        <KpiCard
          label="نسبة الإشغال"
          value={`${company.occ}%`}
          color="#8b5cf6"
          icon="📈"
        />
        <KpiCard
          label="معدل الإلغاء"
          value={`${company.cancel}%`}
          color="#ef4444"
          icon="❌"
        />
        <KpiCard
          label="الحجوزات النشطة"
          value={fmt(company.active)}
          color="#f59e0b"
          icon="✅"
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <KpiCard
          label="الرحلات اليومية"
          value={company.flights}
          color="#3b82f6"
          icon="🛫"
        />
        <KpiCard
          label="متوسط التأخير (دقيقة)"
          value={company.delay}
          color="#f59e0b"
          icon="⏱️"
        />
        <KpiCard
          label="معدل الالتزام"
          value={`${company.commit}%`}
          color="#10b981"
          icon="✔️"
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 12,
            padding: 16,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.5)",
              marginBottom: 12,
            }}
          >
            الإيرادات الشهرية
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={sparkData}>
              <defs>
                <linearGradient id="cg1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
              />
              <YAxis
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}ك`}
                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
              />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                }}
                formatter={(v) => fmtCurrency(v)}
              />
              <Area
                type="monotone"
                dataKey="rev"
                stroke="#3b82f6"
                fill="url(#cg1)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 12,
            padding: 16,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.5)",
              marginBottom: 12,
            }}
          >
            مبيعات التذاكر الشهرية
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={sparkData}>
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
              />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                }}
              />
              <Bar
                dataKey="tickets"
                name="التذاكر"
                fill="#10b981"
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const TransportCompaniesModule = () => {
  const sectors = [
    { id: "aviation", label: "الطيران" },
    { id: "trains", label: "القطارات" },
    { id: "sleeping", label: "القطارات النوم" },
    { id: "buses", label: "الأتوبيسات" },
  ];
  const [sector, setSector] = useState("aviation");
  const [company, setCompany] = useState(companies.aviation[0]);

  const selectSector = (s) => {
    setSector(s);
    setCompany(companies[s][0]);
  };

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="شركات النقل"
        sub="إدارة ومتابعة شركات النقل المنضمة للمنصة"
      />
      <div style={{ marginBottom: 20 }}>
        <TabBar tabs={sectors} active={sector} onChange={selectSector} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "240px 1fr",
          gap: 16,
          minHeight: 520,
        }}
      >
        {/* Company List */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 12,
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.35)",
              marginBottom: 12,
              padding: "0 4px",
            }}
          >
            الشركات المنضمة
          </div>
          {companies[sector].map((c) => (
            <button
              key={c.id}
              onClick={() => setCompany(c)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background:
                  company.id === c.id ? "rgba(59,130,246,0.2)" : "transparent",
                borderRight:
                  company.id === c.id
                    ? "3px solid #3b82f6"
                    : "3px solid transparent",
                color:
                  company.id === c.id ? "#3b82f6" : "rgba(255,255,255,0.6)",
                textAlign: "right",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: company.id === c.id ? 600 : 400,
                transition: "all 0.15s",
                marginBottom: 2,
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
        {/* Company Detail */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            overflow: "hidden",
          }}
        >
          <CompanyDashboard company={company} />
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 3: BOOKING MANAGEMENT
// ═══════════════════════════════════════════════════════════════════

const BookingModule = () => {
  const tabs = [
    { id: "new", label: "حجز جديد" },
    { id: "search", label: "بحث وتتبع" },
    { id: "cancel", label: "إلغاء وتعديل" },
    { id: "refund", label: "استرداد" },
  ];
  const [tab, setTab] = useState("new");
  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    company: "",
    type: "aviation",
    passengers: 1,
    class: "economy",
  });

  const allCompanies = Object.values(companies).flat();
  const sectorCompanies = companies[form.type] || [];

  const bookings = Array.from({ length: 10 }, (_, i) => ({
    id: `BK-${100000 + i}`,
    name: [
      "أحمد محمد علي",
      "سارة حسن",
      "محمد إبراهيم",
      "نور الدين",
      "فاطمة حسن",
    ][i % 5],
    route: [
      "القاهرة → الإسكندرية",
      "الإسكندرية → أسوان",
      "القاهرة → شرم الشيخ",
      "الأقصر → القاهرة",
      "القاهرة → الغردقة",
    ][i % 5],
    company: ["EgyptAir", "ENR", "Go Bus", "Watania", "Air Cairo"][i % 5],
    date: `2024-${String(i + 1).padStart(2, "0")}-15`,
    status: ["مؤكد", "في الانتظار", "مُلغى", "مؤكد", "مؤكد"][i % 5],
    amount: [1200, 450, 250, 800, 950][i % 5],
  }));

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="إدارة الحجوزات"
        sub="حجز ومتابعة وإدارة تذاكر النقل عبر جميع الشركات"
      />
      <div style={{ marginBottom: 24 }}>
        <TabBar tabs={tabs} active={tab} onChange={setTab} />
      </div>

      {tab === "new" && (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "#fff",
                marginBottom: 20,
              }}
            >
              بيانات الحجز
            </div>
            {[
              {
                key: "type",
                label: "قطاع النقل",
                type: "select",
                options: [
                  ["aviation", "الطيران"],
                  ["trains", "القطارات"],
                  ["sleeping", "القطارات النوم"],
                  ["buses", "الأتوبيسات"],
                ],
              },
              {
                key: "company",
                label: "شركة النقل",
                type: "select",
                options: sectorCompanies.map((c) => [c.id, c.name]),
              },
              {
                key: "from",
                label: "من",
                type: "text",
                placeholder: "مدينة المغادرة",
              },
              {
                key: "to",
                label: "إلى",
                type: "text",
                placeholder: "مدينة الوصول",
              },
              { key: "date", label: "تاريخ السفر", type: "date" },
              { key: "passengers", label: "عدد المسافرين", type: "number" },
              {
                key: "class",
                label: "الدرجة",
                type: "select",
                options: [
                  ["economy", "اقتصادية"],
                  ["business", "رجال أعمال"],
                  ["first", "الأولى"],
                ],
              },
            ].map((f) => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: 6,
                  }}
                >
                  {f.label}
                </label>
                {f.type === "select" ? (
                  <select
                    value={form[f.key]}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                    style={{
                      width: "100%",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 8,
                      padding: "9px 12px",
                      color: "#fff",
                      fontFamily: "inherit",
                      fontSize: 13,
                      cursor: "pointer",
                    }}
                  >
                    <option value="" style={{ background: "#1e293b" }}>
                      — اختر —
                    </option>
                    {f.options.map(([v, l]) => (
                      <option
                        key={v}
                        value={v}
                        style={{ background: "#1e293b" }}
                      >
                        {l}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                    style={{
                      width: "100%",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 8,
                      padding: "9px 12px",
                      color: "#fff",
                      fontFamily: "inherit",
                      fontSize: 13,
                      boxSizing: "border-box",
                    }}
                  />
                )}
              </div>
            ))}
            <button
              style={{
                width: "100%",
                background: "#3b82f6",
                border: "none",
                borderRadius: 10,
                padding: "12px",
                color: "#fff",
                fontFamily: "inherit",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                marginTop: 8,
              }}
            >
              🔍 بحث عن رحلات
            </button>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "#fff",
                marginBottom: 20,
              }}
            >
              الرحلات المتاحة
            </div>
            {[
              {
                time: "08:30",
                arr: "10:45",
                price: 1200,
                seats: 24,
                class: "اقتصادية",
              },
              {
                time: "11:00",
                arr: "13:20",
                price: 1450,
                seats: 8,
                class: "رجال أعمال",
              },
              {
                time: "14:45",
                arr: "17:00",
                price: 1100,
                seats: 42,
                class: "اقتصادية",
              },
              {
                time: "18:30",
                arr: "20:45",
                price: 1350,
                seats: 16,
                class: "اقتصادية",
              },
            ].map((f, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.04)",
                  borderRadius: 10,
                  padding: "12px 16px",
                  marginBottom: 10,
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>
                    {f.time} ← {f.arr}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                      marginTop: 2,
                    }}
                  >
                    {f.class} · {f.seats} مقعد متاح
                  </div>
                </div>
                <div style={{ textAlign: "left" }}>
                  <div
                    style={{ fontSize: 16, fontWeight: 700, color: "#10b981" }}
                  >
                    {f.price} ج.م
                  </div>
                  <button
                    style={{
                      background: "#3b82f6",
                      border: "none",
                      borderRadius: 6,
                      padding: "4px 12px",
                      color: "#fff",
                      fontFamily: "inherit",
                      fontSize: 11,
                      cursor: "pointer",
                      marginTop: 4,
                    }}
                  >
                    احجز الآن
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "search" && (
        <div>
          <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
            {["رقم الحجز", "اسم العميل", "شركة النقل", "الحالة"].map((f) => (
              <input
                key={f}
                placeholder={f}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 8,
                  padding: "9px 14px",
                  color: "#fff",
                  fontFamily: "inherit",
                  fontSize: 13,
                  flex: 1,
                }}
              />
            ))}
            <button
              style={{
                background: "#3b82f6",
                border: "none",
                borderRadius: 8,
                padding: "9px 20px",
                color: "#fff",
                fontFamily: "inherit",
                fontSize: 13,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              بحث
            </button>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <DataTable
              cols={[
                { key: "id", label: "رقم الحجز" },
                { key: "name", label: "اسم العميل" },
                { key: "route", label: "المسار" },
                { key: "company", label: "شركة النقل" },
                { key: "date", label: "تاريخ السفر" },
                { key: "amount", label: "المبلغ", render: (v) => `${v} ج.م` },
                {
                  key: "status",
                  label: "الحالة",
                  render: (v) => <StatusBadge status={v} />,
                },
              ]}
              rows={bookings}
              rowKey="id"
            />
          </div>
        </div>
      )}

      {(tab === "cancel" || tab === "refund") && (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "#fff",
                marginBottom: 16,
              }}
            >
              {tab === "cancel" ? "إلغاء / تعديل الحجز" : "طلب استرداد"}
            </div>
            <label
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.5)",
                display: "block",
                marginBottom: 6,
              }}
            >
              رقم الحجز
            </label>
            <input
              placeholder="BK-XXXXXX"
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 8,
                padding: "9px 12px",
                color: "#fff",
                fontFamily: "inherit",
                fontSize: 13,
                boxSizing: "border-box",
                marginBottom: 14,
              }}
            />
            <label
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.5)",
                display: "block",
                marginBottom: 6,
              }}
            >
              السبب
            </label>
            <textarea
              rows={3}
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 8,
                padding: "9px 12px",
                color: "#fff",
                fontFamily: "inherit",
                fontSize: 13,
                boxSizing: "border-box",
                resize: "none",
                marginBottom: 16,
              }}
            />
            <button
              style={{
                background: tab === "cancel" ? "#ef4444" : "#10b981",
                border: "none",
                borderRadius: 10,
                padding: "12px 24px",
                color: "#fff",
                fontFamily: "inherit",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {tab === "cancel" ? "تأكيد الإلغاء" : "تقديم طلب الاسترداد"}
            </button>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "rgba(255,255,255,0.7)",
                marginBottom: 16,
              }}
            >
              {tab === "cancel"
                ? "الإلغاءات الأخيرة"
                : "طلبات الاسترداد المعلقة"}
            </div>
            {Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div>
                  <div style={{ fontSize: 13, color: "#fff" }}>
                    BK-{100010 + i}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                      marginTop: 2,
                    }}
                  >
                    {
                      [
                        "أحمد محمد",
                        "سارة علي",
                        "كريم حسن",
                        "منى سعيد",
                        "هادي خالد",
                      ][i]
                    }
                  </div>
                </div>
                <div style={{ textAlign: "left" }}>
                  <div
                    style={{ fontSize: 13, fontWeight: 600, color: "#ef4444" }}
                  >
                    {[1200, 850, 450, 950, 1100][i]} ج.م
                  </div>
                  <StatusBadge
                    status={tab === "cancel" ? "مغلق" : "قيد المراجعة"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 4: SALES CHANNELS
// ═══════════════════════════════════════════════════════════════════

const SalesChannelsModule = () => {
  const [channelStates, setChannelStates] = useState(
    Object.fromEntries(salesChannels.map((c) => [c.id, c.status === "active"])),
  );
  const toggle = (id) => setChannelStates((s) => ({ ...s, [id]: !s[id] }));

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="مركز تحكم قنوات البيع"
        sub="إدارة وتحكم كاملة في جميع قنوات البيع والتوزيع"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <KpiCard
          label="القنوات النشطة"
          value="4 / 5"
          color="#10b981"
          icon="📡"
        />
        <KpiCard
          label="إجمالي المعاملات اليوم"
          value={fmt(23362)}
          color="#3b82f6"
          icon="💳"
        />
        <KpiCard
          label="الإيرادات اليوم"
          value={fmtCurrency(11680000)}
          color="#8b5cf6"
          icon="💹"
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 14 }}>
        {salesChannels.map((ch) => (
          <div
            key={ch.id}
            style={{
              display: "grid",
              gridTemplateColumns: "200px 1fr 1fr 1fr 1fr 120px",
              alignItems: "center",
              gap: 20,
              background: channelStates[ch.id]
                ? "rgba(59,130,246,0.06)"
                : "rgba(255,255,255,0.02)",
              border: `1px solid ${channelStates[ch.id] ? "rgba(59,130,246,0.3)" : "rgba(255,255,255,0.07)"}`,
              borderRadius: 12,
              padding: "16px 20px",
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>
                {ch.name}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: channelStates[ch.id] ? "#10b981" : "#ef4444",
                  marginTop: 4,
                }}
              >
                {channelStates[ch.id] ? "● نشط" : "● معطل"}
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: 4,
                }}
              >
                حِمل الخدمة
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 4,
                  height: 6,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${ch.load}%`,
                    background:
                      ch.load > 70
                        ? "#ef4444"
                        : ch.load > 50
                          ? "#f59e0b"
                          : "#10b981",
                    borderRadius: 4,
                  }}
                />
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.5)",
                  marginTop: 3,
                }}
              >
                {ch.load}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                المعاملات
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#fff",
                  marginTop: 2,
                }}
              >
                {fmt(ch.txns)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                الإيرادات
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#10b981",
                  marginTop: 2,
                }}
              >
                {fmtCurrency(ch.revenue)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                وقت التشغيل
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#fff",
                  marginTop: 2,
                }}
              >
                {ch.uptime}%
              </div>
            </div>
            <button
              onClick={() => toggle(ch.id)}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: channelStates[ch.id]
                  ? "rgba(239,68,68,0.2)"
                  : "rgba(16,185,129,0.2)",
                color: channelStates[ch.id] ? "#ef4444" : "#10b981",
                fontFamily: "inherit",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {channelStates[ch.id] ? "تعطيل" : "تفعيل"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 5: AGENT CONTROL
// ═══════════════════════════════════════════════════════════════════

const AgentModule = () => {
  const [agentStates, setAgentStates] = useState(
    Object.fromEntries(agents.map((a) => [a.id, a.status])),
  );
  const toggle = (id) =>
    setAgentStates((s) => ({
      ...s,
      [id]: s[id] === "active" ? "locked" : "active",
    }));

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="لوحة تحكم الوكلاء"
        sub="إدارة الوكلاء والعمولات وحدود الائتمان"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <KpiCard
          label="الوكلاء النشطون"
          value="3 / 4"
          color="#10b981"
          icon="🤝"
        />
        <KpiCard
          label="إجمالي الحجم"
          value={fmtCurrency(15058000)}
          color="#3b82f6"
          icon="💰"
        />
        <KpiCard
          label="إجمالي المعاملات"
          value={fmt(26740)}
          color="#8b5cf6"
          icon="🔁"
        />
        <KpiCard label="متوسط العمولة" value="2.1%" color="#f59e0b" icon="%" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {agents.map((a) => {
          const isActive = agentStates[a.id] === "active";
          const creditPct = (a.used / a.credit) * 100;
          return (
            <div
              key={a.id}
              style={{
                background: isActive
                  ? "rgba(16,185,129,0.05)"
                  : "rgba(239,68,68,0.05)",
                border: `1px solid ${isActive ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}`,
                borderRadius: 14,
                padding: 20,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 16,
                }}
              >
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>
                    {a.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: isActive ? "#10b981" : "#ef4444",
                      marginTop: 4,
                    }}
                  >
                    {isActive ? "● نشط" : "● محظور"}
                  </div>
                </div>
                <button
                  onClick={() => toggle(a.id)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 7,
                    border: "none",
                    cursor: "pointer",
                    background: isActive
                      ? "rgba(239,68,68,0.2)"
                      : "rgba(16,185,129,0.2)",
                    color: isActive ? "#ef4444" : "#10b981",
                    fontFamily: "inherit",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {isActive ? "🔒 تجميد" : "🔓 تفعيل"}
                </button>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                {[
                  ["حجم المعاملات", fmtCurrency(a.volume)],
                  ["عدد المعاملات", fmt(a.txns)],
                  ["نسبة العمولة", `${a.commission}%`],
                  ["حد الائتمان", fmtCurrency(a.credit)],
                ].map(([l, v]) => (
                  <div key={l}>
                    <div
                      style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}
                    >
                      {l}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#fff",
                        marginTop: 2,
                      }}
                    >
                      {v}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 5,
                  }}
                >
                  <span
                    style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}
                  >
                    استخدام الائتمان
                  </span>
                  <span
                    style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}
                  >
                    {fmtCurrency(a.used)} / {fmtCurrency(a.credit)}
                  </span>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: 4,
                    height: 8,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${creditPct}%`,
                      background:
                        creditPct > 80
                          ? "#ef4444"
                          : creditPct > 60
                            ? "#f59e0b"
                            : "#10b981",
                      borderRadius: 4,
                      transition: "width 0.5s",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.4)",
                    marginTop: 3,
                  }}
                >
                  {creditPct.toFixed(0)}% مُستخدَم
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 6: REPORTS
// ═══════════════════════════════════════════════════════════════════

const ReportsModule = () => {
  const [period, setPeriod] = useState("monthly");
  const byChannel = channelData.map((c) => ({
    name: c.name,
    revenue: Math.floor(c.value * 120000),
    txns: Math.floor(c.value * 840),
    commission: Math.floor(c.value * 2400),
  }));

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="مركز التقارير المتقدم"
        sub="تحليلات وتقارير شاملة لجميع جوانب المنصة"
      />

      <div
        style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}
      >
        {[
          ["monthly", "شهري"],
          ["quarterly", "ربعي"],
          ["annual", "سنوي"],
        ].map(([v, l]) => (
          <button
            key={v}
            onClick={() => setPeriod(v)}
            style={{
              padding: "8px 20px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              background: period === v ? "#3b82f6" : "rgba(255,255,255,0.06)",
              color: period === v ? "#fff" : "rgba(255,255,255,0.6)",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: period === v ? 600 : 400,
            }}
          >
            {l}
          </button>
        ))}
        <button
          style={{
            padding: "8px 20px",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.15)",
            cursor: "pointer",
            background: "transparent",
            color: "rgba(255,255,255,0.6)",
            fontFamily: "inherit",
            fontSize: 13,
            marginRight: "auto",
          }}
        >
          📤 تصدير Excel
        </button>
        <button
          style={{
            padding: "8px 20px",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.15)",
            cursor: "pointer",
            background: "transparent",
            color: "rgba(255,255,255,0.6)",
            fontFamily: "inherit",
            fontSize: 13,
          }}
        >
          📄 تصدير PDF
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 16,
            }}
          >
            الإيرادات حسب الفترة
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={revenueData.slice(
                0,
                period === "monthly" ? 6 : period === "quarterly" ? 4 : 12,
              )}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.06)"
              />
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              />
              <YAxis
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}ك`}
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                }}
                formatter={(v) => fmtCurrency(v)}
              />
              <Bar
                dataKey="aviation"
                stackId="a"
                name="الطيران"
                fill="#3b82f6"
              />
              <Bar
                dataKey="trains"
                stackId="a"
                name="القطارات"
                fill="#10b981"
              />
              <Bar
                dataKey="buses"
                stackId="a"
                name="الأتوبيسات"
                fill="#f59e0b"
              />
              <Bar
                dataKey="sleeping"
                stackId="a"
                name="النوم"
                fill="#8b5cf6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 20,
            overflowX: "auto",
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 16,
            }}
          >
            الإيرادات حسب القناة
          </div>
          <DataTable
            cols={[
              { key: "name", label: "القناة" },
              {
                key: "revenue",
                label: "الإيرادات",
                render: (v) => fmtCurrency(v),
              },
              { key: "txns", label: "المعاملات", render: (v) => fmt(v) },
              {
                key: "commission",
                label: "العمولات",
                render: (v) => fmtCurrency(v),
              },
            ]}
            rows={byChannel}
            rowKey="name"
          />
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 7: FINANCIAL DASHBOARD
// ═══════════════════════════════════════════════════════════════════

const FinancialModule = () => {
  const gateways = [
    { name: "فوري", txns: 8420, volume: 4280000, success: 99.2, pending: 124 },
    { name: "مدى", txns: 6840, volume: 3420000, success: 98.8, pending: 86 },
    {
      name: "فيزا/ماستركارد",
      txns: 5280,
      volume: 7840000,
      success: 99.6,
      pending: 42,
    },
    {
      name: "آبل باي",
      txns: 2840,
      volume: 1420000,
      success: 99.8,
      pending: 18,
    },
  ];

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="لوحة التحكم المالية"
        sub="التسويات والتحصيلات ورصد المستردات"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <KpiCard
          label="إجمالي التحصيلات"
          value={fmtCurrency(16960000)}
          color="#10b981"
          icon="✅"
          trend={12.4}
        />
        <KpiCard
          label="في انتظار التسوية"
          value={fmtCurrency(2840000)}
          color="#f59e0b"
          icon="⏳"
        />
        <KpiCard
          label="المستردات المعلقة"
          value={fmtCurrency(284000)}
          color="#ef4444"
          icon="↩️"
        />
        <KpiCard label="نسبة التطابق" value="99.1%" color="#8b5cf6" icon="🔐" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 16,
            }}
          >
            أداء بوابات الدفع
          </div>
          {gateways.map((g) => (
            <div
              key={g.name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 0",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>
                  {g.name}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.4)",
                    marginTop: 2,
                  }}
                >
                  {fmt(g.txns)} معاملة · {g.pending} معلقة
                </div>
              </div>
              <div style={{ textAlign: "left" }}>
                <div
                  style={{ fontSize: 13, fontWeight: 600, color: "#10b981" }}
                >
                  {g.success}%
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                  {fmtCurrency(g.volume)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 16,
            }}
          >
            التدفق النقدي الشهري
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart
              data={revenueData.slice(0, 8).map((r) => ({
                name: r.name,
                collections:
                  (r.aviation + r.trains + r.buses + r.sleeping) * 0.95,
                refunds: (r.aviation + r.trains) * 0.04,
              }))}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.06)"
              />
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              />
              <YAxis
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}ك`}
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                }}
                formatter={(v) => fmtCurrency(v)}
              />
              <Line
                type="monotone"
                dataKey="collections"
                name="التحصيلات"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="refunds"
                name="المستردات"
                stroke="#ef4444"
                strokeWidth={2}
                dot={false}
                strokeDasharray="5 3"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 8: CUSTOMER SERVICE + COMPLAINTS
// ═══════════════════════════════════════════════════════════════════

const CustomerServiceModule = () => {
  const tabs = [
    { id: "booking", label: "عملية الحجز" },
    { id: "support", label: "دعم المعاملات" },
    { id: "complaints", label: "الشكاوي والمقترحات" },
  ];
  const [tab, setTab] = useState("booking");
  const [filter, setFilter] = useState("all");

  const complaintStats = [
    { label: "إجمالي الشكاوي", value: 142, color: "#3b82f6" },
    { label: "الشكاوي المفتوحة", value: 38, color: "#f59e0b" },
    { label: "الشكاوي المغلقة", value: 104, color: "#10b981" },
    { label: "متوسط زمن الاستجابة", value: "4.2 ساعة", color: "#8b5cf6" },
    { label: "نسبة رضا العملاء", value: "88.4%", color: "#10b981" },
  ];

  const trendData = MONTHS.slice(0, 8).map((m, i) => ({
    name: m,
    complaints: 8 + Math.floor(Math.random() * 12) + i,
    resolved: 6 + Math.floor(Math.random() * 10) + i,
  }));

  const filtered =
    filter === "all"
      ? complaints
      : complaints.filter((c) => c.status === filter);

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="خدمة العملاء"
        sub="دعم العملاء وإدارة الشكاوي والمقترحات"
      />
      <div style={{ marginBottom: 24 }}>
        <TabBar tabs={tabs} active={tab} onChange={setTab} />
      </div>

      {tab === "complaints" && (
        <div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 12,
              marginBottom: 24,
            }}
          >
            {complaintStats.map((s) => (
              <KpiCard
                key={s.label}
                label={s.label}
                value={s.value}
                color={s.color}
              />
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: 20,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 14,
                padding: 20,
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.7)",
                  marginBottom: 16,
                }}
              >
                اتجاه الشكاوي الشهري
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={trendData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.06)"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
                  />
                  <YAxis
                    tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0f172a",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: 8,
                    }}
                  />
                  <Bar
                    dataKey="complaints"
                    name="الشكاوي"
                    fill="#ef4444"
                    radius={[3, 3, 0, 0]}
                  />
                  <Bar
                    dataKey="resolved"
                    name="تم الحل"
                    fill="#10b981"
                    radius={[3, 3, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 14,
                padding: 20,
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.7)",
                  marginBottom: 16,
                }}
              >
                حسب النوع
              </div>
              {[
                ["تأخير الرحلات", 32, "#ef4444"],
                ["مشاكل الحجز", 28, "#f59e0b"],
                ["مشاكل الدفع", 24, "#8b5cf6"],
                ["خدمة العملاء", 18, "#3b82f6"],
                ["اقتراحات", 14, "#10b981"],
                ["شكاوي تقنية", 12, "#6b7280"],
              ].map(([l, v, c]) => (
                <div key={l} style={{ marginBottom: 10 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}
                    >
                      {l}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: c }}>
                      {v}
                    </span>
                  </div>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      borderRadius: 3,
                      height: 5,
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${(v / 32) * 100}%`,
                        background: c,
                        borderRadius: 3,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Filter + Table */}
          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 14,
              flexWrap: "wrap",
            }}
          >
            {[
              ["all", "الكل"],
              ["جديد", "جديد"],
              ["قيد المراجعة", "قيد المراجعة"],
              ["قيد التنفيذ", "قيد التنفيذ"],
              ["تم الحل", "تم الحل"],
              ["مغلق", "مغلق"],
            ].map(([v, l]) => (
              <button
                key={v}
                onClick={() => setFilter(v)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 7,
                  border: "none",
                  cursor: "pointer",
                  background:
                    filter === v ? "#3b82f6" : "rgba(255,255,255,0.06)",
                  color: filter === v ? "#fff" : "rgba(255,255,255,0.5)",
                  fontFamily: "inherit",
                  fontSize: 12,
                }}
              >
                {l}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <DataTable
              cols={[
                { key: "id", label: "رقم الشكوى" },
                { key: "client", label: "اسم العميل" },
                { key: "company", label: "شركة النقل" },
                { key: "type", label: "نوع الشكوى" },
                {
                  key: "priority",
                  label: "الأولوية",
                  render: (v) => <StatusBadge status={v} />,
                },
                {
                  key: "status",
                  label: "الحالة",
                  render: (v) => <StatusBadge status={v} />,
                },
                { key: "created", label: "تاريخ الإنشاء" },
                { key: "assignee", label: "المسؤول" },
              ]}
              rows={filtered}
              rowKey="id"
            />
          </div>
        </div>
      )}

      {tab === "booking" && (
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 24,
            maxWidth: 600,
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: "#fff",
              marginBottom: 20,
            }}
          >
            حجز مُساعَد — من خلال الموظف
          </div>
          {[
            "اسم العميل",
            "رقم الهاتف",
            "الرقم القومي",

            "شركة النقل",
            "المسار",
            "التاريخ",
          ].map((f) => (
            <div key={f} style={{ marginBottom: 14 }}>
              <label
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.5)",
                  display: "block",
                  marginBottom: 6,
                }}
              >
                {f}
              </label>
              <input
                placeholder={f}
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 8,
                  padding: "9px 12px",
                  color: "#fff",
                  fontFamily: "inherit",
                  fontSize: 13,
                  boxSizing: "border-box",
                }}
              />
            </div>
          ))}
          <button
            style={{
              background: "#3b82f6",
              border: "none",
              borderRadius: 10,
              padding: "12px 28px",
              color: "#fff",
              fontFamily: "inherit",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            متابعة الحجز
          </button>
        </div>
      )}

      {tab === "support" && (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "#fff",
                marginBottom: 16,
              }}
            >
              بحث عن معاملة
            </div>
            {["رقم المعاملة", "رقم الحجز", "رقم الهاتف"].map((f) => (
              <div key={f} style={{ marginBottom: 12 }}>
                <label
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)",
                    display: "block",
                    marginBottom: 5,
                  }}
                >
                  {f}
                </label>
                <input
                  placeholder={f}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 8,
                    padding: "9px 12px",
                    color: "#fff",
                    fontFamily: "inherit",
                    fontSize: 13,
                    boxSizing: "border-box",
                  }}
                />
              </div>
            ))}
            <button
              style={{
                background: "#3b82f6",
                border: "none",
                borderRadius: 10,
                padding: "10px 24px",
                color: "#fff",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              🔍 بحث
            </button>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "#fff",
                marginBottom: 16,
              }}
            >
              تجاوز يدوي
            </div>
            <div
              style={{
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.3)",
                borderRadius: 8,
                padding: 12,
                marginBottom: 16,
              }}
            >
              <span style={{ fontSize: 12, color: "#ef4444" }}>
                ⚠️ يستلزم صلاحيات مُشرِف
              </span>
            </div>
            {["رقم المعاملة", "نوع التجاوز", "المبرر"].map((f) => (
              <div key={f} style={{ marginBottom: 12 }}>
                <label
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)",
                    display: "block",
                    marginBottom: 5,
                  }}
                >
                  {f}
                </label>
                <input
                  placeholder={f}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 8,
                    padding: "9px 12px",
                    color: "#fff",
                    fontFamily: "inherit",
                    fontSize: 13,
                    boxSizing: "border-box",
                  }}
                />
              </div>
            ))}
            <button
              style={{
                background: "#f59e0b",
                border: "none",
                borderRadius: 10,
                padding: "10px 24px",
                color: "#000",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              تنفيذ التجاوز
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 9: ADMINISTRATION
// ═══════════════════════════════════════════════════════════════════

const AdminModule = () => {
  const tabs = [
    { id: "users", label: "المستخدمون" },
    { id: "security", label: "الأمان" },
    { id: "pricing", label: "محرك التسعير" },
    { id: "notifications", label: "الإشعارات" },
    { id: "localization", label: "الإعدادات المحلية" },
    { id: "infra", label: "البنية التحتية" },
  ];
  const [tab, setTab] = useState("users");

  const users = [
    {
      name: "أحمد حسن",
      role: "مدير النظام",
      status: "نشط",
      last: "منذ 5 دقائق",
    },
    {
      name: "سارة محمود",
      role: "مشرف المبيعات",
      status: "نشط",
      last: "منذ 18 دقيقة",
    },
    {
      name: "محمد علي",
      role: "محلل مالي",
      status: "غير نشط",
      last: "منذ ساعتين",
    },
    {
      name: "نادية كمال",
      role: "دعم العملاء",
      status: "نشط",
      last: "منذ دقيقتين",
    },
    {
      name: "كريم سامي",
      role: "مدير العمليات",
      status: "نشط",
      last: "منذ 42 دقيقة",
    },
  ];

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="إدارة النظام"
        sub="إعدادات وتكوين منصة النقل الموحدة"
      />
      <div style={{ marginBottom: 24 }}>
        <TabBar tabs={tabs} active={tab} onChange={setTab} />
      </div>

      {tab === "users" && (
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: 14,
            }}
          >
            <button
              style={{
                background: "#3b82f6",
                border: "none",
                borderRadius: 8,
                padding: "9px 20px",
                color: "#fff",
                fontFamily: "inherit",
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              + إضافة مستخدم جديد
            </button>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <DataTable
              cols={[
                { key: "name", label: "الاسم" },
                { key: "role", label: "الدور" },
                {
                  key: "status",
                  label: "الحالة",
                  render: (v) => (
                    <StatusBadge status={v === "نشط" ? "active" : "locked"} />
                  ),
                },
                { key: "last", label: "آخر نشاط" },
                {
                  key: "actions",
                  label: "إجراءات",
                  render: (_, r) => (
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        style={{
                          background: "rgba(59,130,246,0.2)",
                          border: "none",
                          borderRadius: 5,
                          padding: "4px 10px",
                          color: "#3b82f6",
                          fontFamily: "inherit",
                          fontSize: 11,
                          cursor: "pointer",
                        }}
                      >
                        تعديل
                      </button>
                      <button
                        style={{
                          background: "rgba(239,68,68,0.2)",
                          border: "none",
                          borderRadius: 5,
                          padding: "4px 10px",
                          color: "#ef4444",
                          fontFamily: "inherit",
                          fontSize: 11,
                          cursor: "pointer",
                        }}
                      >
                        حذف
                      </button>
                    </div>
                  ),
                },
              ]}
              rows={users}
              rowKey="name"
            />
          </div>
        </div>
      )}

      {tab === "pricing" && (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
        >
          {[
            {
              title: "التسعير الأساسي",
              fields: [
                "نسبة رسوم الخدمة",
                "الحد الأدنى للرسوم",
                "الحد الأقصى للرسوم",
              ],
            },
            {
              title: "رسوم الإلغاء",
              fields: ["خلال 24 ساعة", "خلال 48 ساعة", "أكثر من 48 ساعة"],
            },
            {
              title: "التسعير الموسمي",
              fields: ["موسم الذروة", "موسم الاعتدال", "موسم الهدوء"],
            },
            {
              title: "قواعد الاسترداد",
              fields: [
                "مهلة الاسترداد الكاملة",
                "استرداد جزئي",
                "رسوم معالجة الاسترداد",
              ],
            },
          ].map((section) => (
            <div
              key={section.title}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 14,
                padding: 20,
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#fff",
                  marginBottom: 16,
                }}
              >
                {section.title}
              </div>
              {section.fields.map((f) => (
                <div
                  key={f}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <label
                    style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}
                  >
                    {f}
                  </label>
                  <input
                    placeholder="0.00"
                    style={{
                      width: 100,
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 6,
                      padding: "6px 10px",
                      color: "#fff",
                      fontFamily: "inherit",
                      fontSize: 13,
                      textAlign: "left",
                    }}
                  />
                </div>
              ))}
              <button
                style={{
                  marginTop: 8,
                  background: "#3b82f6",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 20px",
                  color: "#fff",
                  fontFamily: "inherit",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                حفظ
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "notifications" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
          }}
        >
          {[
            {
              title: "SMS",
              icon: "📱",
              fields: [
                "مزود الخدمة",
                "رقم المُرسِل",
                "قالب الحجز",
                "قالب الإلغاء",
              ],
            },
            {
              title: "البريد الإلكتروني",
              icon: "📧",
              fields: ["خادم SMTP", "المنفذ", "المُرسِل", "قالب الرسالة"],
            },
            {
              title: "الإشعارات الفورية",
              icon: "🔔",
              fields: [
                "مفتاح FCM",
                "معرف التطبيق",
                "نص الإشعار",
                "رابط الإجراء",
              ],
            },
          ].map((ch) => (
            <div
              key={ch.title}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 14,
                padding: 20,
              }}
            >
              <div style={{ fontSize: 16, marginBottom: 4 }}>{ch.icon}</div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#fff",
                  marginBottom: 16,
                }}
              >
                {ch.title}
              </div>
              {ch.fields.map((f) => (
                <div key={f} style={{ marginBottom: 12 }}>
                  <label
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                      display: "block",
                      marginBottom: 4,
                    }}
                  >
                    {f}
                  </label>
                  <input
                    placeholder={f}
                    style={{
                      width: "100%",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 6,
                      padding: "7px 10px",
                      color: "#fff",
                      fontFamily: "inherit",
                      fontSize: 12,
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              ))}
              <button
                style={{
                  background: "#3b82f6",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 20px",
                  color: "#fff",
                  fontFamily: "inherit",
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                حفظ الإعدادات
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "infra" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 14,
            marginBottom: 24,
          }}
        >
          {[
            {
              label: "وقت تشغيل الخوادم",
              value: "99.97%",
              color: "#10b981",
              icon: "🖥️",
            },
            {
              label: "استخدام المعالج",
              value: "42%",
              color: "#3b82f6",
              icon: "⚙️",
            },
            {
              label: "استخدام الذاكرة",
              value: "68%",
              color: "#f59e0b",
              icon: "💾",
            },
            {
              label: "آخر نسخ احتياطي",
              value: "منذ 4 ساعات",
              color: "#8b5cf6",
              icon: "💿",
            },
          ].map((m) => (
            <KpiCard
              key={m.label}
              label={m.label}
              value={m.value}
              color={m.color}
              icon={m.icon}
            />
          ))}
        </div>
      )}

      {(tab === "security" || tab === "localization") && (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
        >
          {tab === "security" ? (
            <>
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14,
                  padding: 24,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 16,
                  }}
                >
                  إعدادات المصادقة
                </div>
                {[
                  "مدة الجلسة (دقيقة)",
                  "عدد محاولات تسجيل الدخول",
                  "مدة تعطيل الحساب",
                ].map((f) => (
                  <div key={f} style={{ marginBottom: 14 }}>
                    <label
                      style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.5)",
                        display: "block",
                        marginBottom: 5,
                      }}
                    >
                      {f}
                    </label>
                    <input
                      placeholder="0"
                      style={{
                        width: "100%",
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 8,
                        padding: "9px 12px",
                        color: "#fff",
                        fontFamily: "inherit",
                        fontSize: 13,
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                ))}
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14,
                  padding: 24,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 16,
                  }}
                >
                  سجل تسجيل الدخول
                </div>
                {Array.from({ length: 5 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "8px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <span
                      style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}
                    >
                      {
                        [
                          "admin@platform",
                          "sara@platform",
                          "ops@platform",
                          "finance@platform",
                          "support@platform",
                        ][i]
                      }
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: i === 2 ? "#ef4444" : "#10b981",
                      }}
                    >
                      {i === 2 ? "فشل" : "نجاح"} · منذ {[2, 5, 8, 12, 18][i]}{" "}
                      دقيقة
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14,
                  padding: 24,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 16,
                  }}
                >
                  اللغة والمنطقة
                </div>
                {[
                  ["اللغة الافتراضية", "العربية"],
                  ["المنطقة الزمنية", "القاهرة (UTC+2)"],
                  ["تنسيق التاريخ", "DD/MM/YYYY"],
                  ["العملة", "الجنيه المصري (EGP)"],
                ].map(([l, v]) => (
                  <div
                    key={l}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "10px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <span
                      style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}
                    >
                      {l}
                    </span>
                    <span
                      style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14,
                  padding: 24,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 16,
                  }}
                >
                  تخصيص KPI
                </div>
                {[
                  "نسبة الإشغال المستهدفة",
                  "معدل رضا العملاء المستهدف",
                  "هامش الإيرادات المستهدف",
                ].map((f) => (
                  <div key={f} style={{ marginBottom: 14 }}>
                    <label
                      style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.5)",
                        display: "block",
                        marginBottom: 5,
                      }}
                    >
                      {f}
                    </label>
                    <input
                      placeholder="0"
                      style={{
                        width: "100%",
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 8,
                        padding: "9px 12px",
                        color: "#fff",
                        fontFamily: "inherit",
                        fontSize: 13,
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// MODULE 10: ANALYTICS
// ═══════════════════════════════════════════════════════════════════

const AnalyticsModule = () => {
  const forecastData = MONTHS.map((m, i) => ({
    name: m,
    actual: i < 8 ? 420000 + i * 18000 + Math.sin(i) * 40000 : null,
    forecast:
      420000 + i * 18000 + Math.sin(i) * 40000 + (i >= 7 ? i * 5000 : 0),
  }));

  const peakData = [
    { day: "الجمعة", value: 92 },
    { day: "الخميس", value: 84 },
    { day: "الأحد", value: 71 },
    { day: "الأربعاء", value: 64 },
    { day: "السبت", value: 88 },
    { day: "الثلاثاء", value: 58 },
    { day: "الاثنين", value: 52 },
  ];

  return (
    <div style={{ padding: "24px 28px" }}>
      <SectionTitle
        title="مركز التحليلات المتقدمة"
        sub="توقعات الطلب · تحليل السلوك · تحسين الإيرادات"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <KpiCard
          label="نمو الإيرادات المتوقع"
          value="+18.4%"
          color="#10b981"
          icon="📈"
          trend={18.4}
        />
        <KpiCard
          label="ذروة الطلب القادمة"
          value="عيد الأضحى"
          color="#f59e0b"
          icon="📅"
        />
        <KpiCard
          label="أعلى قناة أداءً"
          value="تطبيق الجوال"
          color="#3b82f6"
          icon="📱"
        />
        <KpiCard
          label="كفاءة التسعير"
          value="87.2%"
          color="#8b5cf6"
          icon="🎯"
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 16,
            }}
          >
            توقعات الإيرادات (الفعلي مقابل المتوقع)
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={forecastData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.06)"
              />
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              />
              <YAxis
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}ك`}
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                }}
                formatter={(v) => fmtCurrency(v)}
              />
              <Line
                type="monotone"
                dataKey="actual"
                name="فعلي"
                stroke="#3b82f6"
                strokeWidth={2.5}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="forecast"
                name="متوقع"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                strokeDasharray="6 3"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: 20,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 16,
            }}
          >
            الطلب حسب اليوم (%)
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={peakData} layout="vertical">
              <XAxis
                type="number"
                domain={[0, 100]}
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }}
                tickFormatter={(v) => `${v}%`}
              />
              <YAxis
                dataKey="day"
                type="category"
                tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }}
                width={60}
              />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                }}
                formatter={(v) => [`${v}%`, "الطلب"]}
              />
              <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 14,
          padding: 20,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "rgba(255,255,255,0.7)",
            marginBottom: 16,
          }}
        >
          تحليل سلوك القنوات
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 14,
          }}
        >
          {salesChannels.map((ch) => {
            const convRate = (50 + Math.random() * 35).toFixed(1);
            const avgTicket = Math.floor(800 + Math.random() * 600);
            return (
              <div
                key={ch.id}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  borderRadius: 10,
                  padding: 14,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#fff",
                    marginBottom: 12,
                  }}
                >
                  {ch.name}
                </div>
                {[
                  ["معدل التحويل", `${convRate}%`],
                  ["متوسط قيمة التذكرة", `${avgTicket} ج.م`],
                  [
                    "معدل التخلي",
                    `${(100 - parseFloat(convRate)).toFixed(1)}%`,
                  ],
                ].map(([l, v]) => (
                  <div key={l} style={{ marginBottom: 8 }}>
                    <div
                      style={{ fontSize: 10, color: "rgba(255,255,255,0.35)" }}
                    >
                      {l}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#fff",
                        marginTop: 1,
                      }}
                    >
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// LAYOUT — Sidebar + TopBar + MainLayout
// ═══════════════════════════════════════════════════════════════════

const navItems = [
  { id: "dashboard", label: "لوحة القيادة", icon: "🏠" },
  { id: "companies", label: "شركات النقل", icon: "🚀" },
  // { id: "booking", label: "إدارة الحجوزات", icon: "🎫" },
  { id: "channels", label: "قنوات البيع", icon: "📡" },
  { id: "agents", label: "الوكلاء", icon: "🤝" },
  { id: "reports", label: "التقارير", icon: "📊" },
  { id: "financial", label: "المالية", icon: "💰" },
  // { id: "service", label: "خدمة العملاء", icon: "🎧" },
  { id: "admin", label: "الإدارة", icon: "⚙️" },
  { id: "analytics", label: "التحليلات", icon: "📈" },
  { id: "callcenter", label: "مركز الاتصال", icon: "📞" },
];

// ═══════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════

export default function App() {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Live clock
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const moduleComponents = {
    dashboard: <DashboardModule />,
    companies: <TransportCompaniesModule />,
    booking: <BookingModule />,
    channels: <SalesChannelsModule />,
    agents: <AgentModule />,
    reports: <ReportsModule />,
    financial: <FinancialModule />,
    service: <CustomerServiceModule />,
    admin: <AdminModule />,
    analytics: <AnalyticsModule />,
    callcenter: <CallCenterModule />,
  };

  const activeNav = navItems.find((n) => n.id === activeModule);

  return (
    <div
      dir="rtl"
      style={{
        fontFamily: "'Cairo', 'Segoe UI', sans-serif",
        background: "#060c1a",
        minHeight: "100vh",
        display: "flex",
        overflow: "hidden",
        color: "#fff",
      }}
    >
      {/* Ambient background glow */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
          background:
            "radial-gradient(ellipse at 20% 20%, rgba(37,99,235,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(16,185,129,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* SIDEBAR */}
      <div
        style={{
          width: sidebarOpen ? 220 : 64,
          minHeight: "100vh",
          background: "rgba(255,255,255,0.03)",
          borderLeft: "1px solid rgba(255,255,255,0.07)",
          display: "flex",
          flexDirection: "column",
          transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)",
          zIndex: 10,
          overflow: "hidden",
          flexShrink: 0,
          position: "relative",
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: "20px 16px 16px",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 36,
                height: 36,
                background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                flexShrink: 0,
              }}
            >
              🚄
            </div>
            {sidebarOpen && (
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#fff",
                    whiteSpace: "nowrap",
                  }}
                >
                  منصة النقل
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "rgba(255,255,255,0.35)",
                    whiteSpace: "nowrap",
                  }}
                >
                  UNIFIED TRANSPORT
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 10px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background:
                  activeModule === item.id
                    ? "rgba(59,130,246,0.2)"
                    : "transparent",
                borderRight:
                  activeModule === item.id
                    ? "3px solid #3b82f6"
                    : "3px solid transparent",
                color:
                  activeModule === item.id
                    ? "#3b82f6"
                    : "rgba(255,255,255,0.55)",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: activeModule === item.id ? 600 : 400,
                transition: "all 0.15s",
                marginBottom: 2,
                justifyContent: sidebarOpen ? "flex-start" : "center",
              }}
            >
              <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
              {sidebarOpen && (
                <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div
          style={{
            padding: "12px 8px",
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <button
            onClick={() => setSidebarOpen((s) => !s)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: 7,
              border: "none",
              cursor: "pointer",
              background: "rgba(255,255,255,0.05)",
              color: "rgba(255,255,255,0.4)",
              fontFamily: "inherit",
              fontSize: 18,
            }}
          >
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* TOP BAR */}
        <div
          style={{
            height: 60,
            background: "rgba(255,255,255,0.03)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 18 }}>{activeNav?.icon}</span>
            <span style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>
              {activeNav?.label}
            </span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
              / منصة توزيع النقل الموحدة
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* Live indicator */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#10b981",
                  display: "inline-block",
                  boxShadow: "0 0 6px #10b981",
                  animation: "pulse 2s infinite",
                }}
              />
              <span style={{ fontSize: 11, color: "#10b981", fontWeight: 600 }}>
                مباشر
              </span>
            </div>
            {/* Clock */}
            <div
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.5)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {time.toLocaleTimeString("ar-EG")}
            </div>
            {/* Date */}
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
              {time.toLocaleDateString("ar-EG", {
                weekday: "short",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
            {/* User */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#2563eb,#7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                م
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#fff", fontWeight: 600 }}>
                  مدير النظام
                </div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)" }}>
                  admin@platform.eg
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MODULE CONTENT */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {moduleComponents[activeModule]}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: rgba(255,255,255,0.03); }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
        input, select, textarea { outline: none; }
        input:focus, select:focus, textarea:focus { border-color: rgba(59,130,246,0.5) !important; }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
