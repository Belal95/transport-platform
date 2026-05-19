/**
 * CallCenterModule.jsx
 * ─────────────────────────────────────────────────────────────────
 * Drop-in component for the Unified Transport Distribution Platform.
 *
 * HOW TO EMBED:
 *   1. Copy this file to /src/components/CallCenterModule.jsx
 *   2. In App.jsx, add the import at the top:
 *        import { CallCenterModule } from "./components/CallCenterModule";
 *   3. Add a nav entry in the navItems array:
 *        { id: "callcenter", label: "مركز الاتصال", icon: "📞" }
 *   4. Add to moduleComponents:
 *        callcenter: <CallCenterModule />,
 *
 * No extra dependencies needed — uses only React hooks + the same
 * inline-style approach as the rest of the app.
 * ─────────────────────────────────────────────────────────────────
 */

import { useState } from "react";

// ── Shared data (mirrors companies data from App.jsx) ─────────────
const TRANSPORT_TYPES = [
  { id: "aviation", label: "✈️  الطيران" },
  { id: "trains", label: "🚂  القطارات" },
  { id: "sleeping", label: "🌙  قطارات النوم" },
  { id: "buses", label: "🚌  الأتوبيسات" },
];

const COMPANIES = {
  aviation: ["EgyptAir", "Air Cairo", "Nile Air", "Flynas"],
  trains: ["الهيئة القومية لسكك حديد مصر", "قطارات VIP", "قطارات تالجو"],
  sleeping: ["Watania Sleeping Trains", "Abela Egypt"],
  buses: ["Go Bus", "Blue Bus", "SuperJet", "East Delta"],
};

const CITIES = [
  "القاهرة",
  "الإسكندرية",
  "الأقصر",
  "أسوان",
  "شرم الشيخ",
  "الغردقة",
  "بورسعيد",
  "الإسماعيلية",
  "المنصورة",
  "طنطا",
  "سوهاج",
  "قنا",
  "مرسى مطروح",
  "دهب",
  "الغردقة",
  "العين السخنة",
];

// ── Palette (consistent with the app's dark theme) ────────────────
const C = {
  bg: "#060c1a",
  surface: "rgba(255,255,255,0.03)",
  border: "rgba(255,255,255,0.08)",
  borderFocus: "rgba(59,130,246,0.55)",
  blue: "#3b82f6",
  blueDim: "rgba(59,130,246,0.15)",
  green: "#10b981",
  greenDim: "rgba(16,185,129,0.12)",
  red: "#ef4444",
  amber: "#f59e0b",
  purple: "#8b5cf6",
  text: "#ffffff",
  textMid: "rgba(255,255,255,0.65)",
  textDim: "rgba(255,255,255,0.38)",
};

// ── Tiny helpers ──────────────────────────────────────────────────
const today = () => new Date().toISOString().split("T")[0];

const inputStyle = (focused) => ({
  width: "100%",
  background: "rgba(255,255,255,0.055)",
  border: `1px solid ${focused ? C.borderFocus : C.border}`,
  borderRadius: 9,
  padding: "10px 14px",
  color: C.text,
  fontFamily: "'Cairo', 'Segoe UI', sans-serif",
  fontSize: 14,
  boxSizing: "border-box",
  outline: "none",
  transition: "border-color 0.18s",
});

const selectStyle = (focused) => ({
  ...inputStyle(focused),
  cursor: "pointer",
  appearance: "none",
  WebkitAppearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,0.4)' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "left 12px center",
  paddingLeft: 32,
});

const btnPrimary = {
  background: C.blue,
  border: "none",
  borderRadius: 10,
  padding: "12px 28px",
  color: "#fff",
  fontFamily: "'Cairo', 'Segoe UI', sans-serif",
  fontSize: 14,
  fontWeight: 700,
  cursor: "pointer",
  transition: "opacity 0.15s",
  letterSpacing: 0.3,
};

const btnSecondary = {
  background: "rgba(255,255,255,0.07)",
  border: `1px solid ${C.border}`,
  borderRadius: 10,
  padding: "12px 22px",
  color: C.textMid,
  fontFamily: "'Cairo', 'Segoe UI', sans-serif",
  fontSize: 14,
  cursor: "pointer",
};

// ── Field wrapper with label ───────────────────────────────────────
const Field = ({ label, required, children }) => (
  <div style={{ marginBottom: 18 }}>
    <label
      style={{
        display: "block",
        fontSize: 12,
        fontWeight: 600,
        color: C.textDim,
        marginBottom: 7,
        letterSpacing: 0.5,
      }}
    >
      {label}
      {required && <span style={{ color: C.red, marginRight: 3 }}>*</span>}
    </label>
    {children}
  </div>
);

// ── Step indicator ─────────────────────────────────────────────────
const StepBar = ({ step }) => {
  const steps = [
    { n: 1, label: "بيانات العميل" },
    { n: 2, label: "حجز التذكرة" },
    { n: 3, label: "التأكيد" },
  ];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 0,
        marginBottom: 32,
      }}
    >
      {steps.map((s, i) => {
        const done = step > s.n;
        const active = step === s.n;
        const color = done ? C.green : active ? C.blue : C.textDim;
        const bgColor = done
          ? C.greenDim
          : active
            ? C.blueDim
            : "rgba(255,255,255,0.04)";
        return (
          <div
            key={s.n}
            style={{
              display: "flex",
              alignItems: "center",
              flex: i < steps.length - 1 ? 1 : "none",
            }}
          >
            {/* Circle */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: bgColor,
                  border: `2px solid ${color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 700,
                  color,
                  transition: "all 0.25s",
                  flexShrink: 0,
                }}
              >
                {done ? "✓" : s.n}
              </div>
              <span
                style={{
                  fontSize: 11,
                  color,
                  whiteSpace: "nowrap",
                  fontWeight: active ? 700 : 400,
                }}
              >
                {s.label}
              </span>
            </div>
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: done ? C.green : C.border,
                  margin: "0 8px",
                  marginBottom: 22,
                  transition: "background 0.3s",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

// ── Card wrapper ───────────────────────────────────────────────────
const Card = ({ children, style = {} }) => (
  <div
    style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderRadius: 16,
      padding: "28px 32px",
      ...style,
    }}
  >
    {children}
  </div>
);

// ── STEP 1: Customer Info ──────────────────────────────────────────
const StepCustomer = ({ data, onChange, onNext }) => {
  const [focused, setFocused] = useState({});
  const set = (k) => (e) => onChange({ ...data, [k]: e.target.value });
  const fb = (k) => ({
    onFocus: () => setFocused((f) => ({ ...f, [k]: true })),
    onBlur: () => setFocused((f) => ({ ...f, [k]: false })),
  });

  const valid =
    data.name.trim() &&
    data.phone.trim().length >= 10 &&
    data.nationalId.trim().length >= 14;

  return (
    <Card>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: C.text,
            marginBottom: 6,
          }}
        >
          بيانات العميل
        </div>
        <div style={{ fontSize: 13, color: C.textDim }}>
          أدخل بيانات العميل للبدء في إجراء الحجز
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0 24px",
        }}
      >
        {/* Full name — full width */}
        <div style={{ gridColumn: "1 / -1" }}>
          <Field label="رقم الهاتف" required>
            <input
              value={data.phone}
              onChange={set("phone")}
              placeholder="01XXXXXXXXX"
              type="tel"
              maxLength={11}
              style={inputStyle(focused.phone)}
              {...fb("phone")}
            />
          </Field>
        </div>

        <Field label="الاسم الكامل" required>
          <input
            value={data.name}
            onChange={set("name")}
            placeholder="مثال: أحمد محمد علي"
            style={inputStyle(focused.name)}
            {...fb("name")}
          />
        </Field>
        <Field label="الرقم القومي" required>
          <input
            value={data.nationalId}
            onChange={set("nationalId")}
            placeholder="14 رقم"
            maxLength={14}
            style={inputStyle(focused.nationalId)}
            {...fb("nationalId")}
          />
        </Field>

        <Field label="البريد الإلكتروني (اختياري)">
          <input
            value={data.email}
            onChange={set("email")}
            placeholder="example@email.com"
            type="email"
            style={inputStyle(focused.email)}
            {...fb("email")}
          />
        </Field>

        <Field label="ملاحظات (اختياري)">
          <input
            value={data.notes}
            onChange={set("notes")}
            placeholder="أي ملاحظات إضافية..."
            style={inputStyle(focused.notes)}
            {...fb("notes")}
          />
        </Field>
      </div>

      {/* Validation hint */}
      {!valid && (
        <div
          style={{
            background: "rgba(245,158,11,0.1)",
            border: "1px solid rgba(245,158,11,0.25)",
            borderRadius: 8,
            padding: "10px 14px",
            fontSize: 12,
            color: C.amber,
            marginBottom: 20,
          }}
        >
          ⚠️ يُرجى تعبئة جميع الحقول الإلزامية (الاسم ، رقم الهاتف ، الرقم
          القومي)
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "flex-start" }}>
        <button
          onClick={onNext}
          disabled={!valid}
          style={{
            ...btnPrimary,
            opacity: valid ? 1 : 0.45,
            cursor: valid ? "pointer" : "not-allowed",
            margin: 1,
          }}
        >
          التالي ← حجز التذكرة
        </button>
        <button
          // onClick={onNext}
          disabled={!valid}
          style={{
            ...btnPrimary,
            opacity: valid ? 1 : 0.45,
            cursor: valid ? "pointer" : "not-allowed",
            margin: 1,
          }}
        >
          شكاوي او مقترح
        </button>
      </div>
    </Card>
  );
};

// ── STEP 2: Ticket Reservation ─────────────────────────────────────
const StepTicket = ({ data, onChange, onNext, onBack }) => {
  const [focused, setFocused] = useState({});
  const set = (k) => (e) => onChange({ ...data, [k]: e.target.value });
  const fb = (k) => ({
    onFocus: () => setFocused((f) => ({ ...f, [k]: true })),
    onBlur: () => setFocused((f) => ({ ...f, [k]: false })),
  });

  // Reset company when type changes
  const setType = (e) =>
    onChange({ ...data, type: e.target.value, company: "" });

  const availableCompanies = data.type ? COMPANIES[data.type] : [];

  const valid =
    data.from &&
    data.to &&
    data.from !== data.to &&
    data.date &&
    data.time &&
    data.type &&
    data.company &&
    data.passengers >= 1;

  // Mock available trips based on selections
  const mockTrips =
    data.from && data.to && data.date && data.company
      ? [
          {
            id: "T1",
            dep: "07:00",
            arr: "09:30",
            price: 850,
            seats: 38,
            class: "اقتصادية",
          },
          {
            id: "T2",
            dep: "10:30",
            arr: "13:00",
            price: 1200,
            seats: 12,
            class: "رجال أعمال",
          },
          {
            id: "T3",
            dep: "14:00",
            arr: "16:30",
            price: 820,
            seats: 54,
            class: "اقتصادية",
          },
          {
            id: "T4",
            dep: "18:45",
            arr: "21:15",
            price: 950,
            seats: 8,
            class: "اقتصادية",
          },
        ]
      : [];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      {/* Left: form */}
      <Card>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: C.text,
            marginBottom: 24,
          }}
        >
          بيانات الرحلة
        </div>

        <Field label="نوع وسيلة النقل" required>
          <select
            value={data.type}
            onChange={setType}
            style={selectStyle(focused.type)}
            {...fb("type")}
          >
            <option value="" style={{ background: "#1e293b" }}>
              — اختر نوع النقل —
            </option>
            {TRANSPORT_TYPES.map((t) => (
              <option key={t.id} value={t.id} style={{ background: "#1e293b" }}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="شركة النقل" required>
          <select
            value={data.company}
            onChange={set("company")}
            style={selectStyle(focused.company)}
            disabled={!data.type}
            {...fb("company")}
          >
            <option value="" style={{ background: "#1e293b" }}>
              {data.type ? "— اختر شركة النقل —" : "اختر نوع النقل أولاً"}
            </option>
            {availableCompanies.map((c) => (
              <option key={c} value={c} style={{ background: "#1e293b" }}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
        >
          <Field label="من (مدينة المغادرة)" required>
            <select
              value={data.from}
              onChange={set("from")}
              style={selectStyle(focused.from)}
              {...fb("from")}
            >
              <option value="" style={{ background: "#1e293b" }}>
                — اختر —
              </option>
              {CITIES.map((c) => (
                <option key={c} value={c} style={{ background: "#1e293b" }}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <Field label="إلى (مدينة الوصول)" required>
            <select
              value={data.to}
              onChange={set("to")}
              style={selectStyle(focused.to)}
              {...fb("to")}
            >
              <option value="" style={{ background: "#1e293b" }}>
                — اختر —
              </option>
              {CITIES.filter((c) => c !== data.from).map((c) => (
                <option key={c} value={c} style={{ background: "#1e293b" }}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
        </div>

        {data.from && data.to && data.from === data.to && (
          <div
            style={{
              color: C.red,
              fontSize: 12,
              marginTop: -10,
              marginBottom: 14,
            }}
          >
            ⚠️ مدينة المغادرة والوصول لا يمكن أن تكونا نفس المدينة
          </div>
        )}

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
        >
          <Field label="تاريخ السفر" required>
            <input
              type="date"
              value={data.date}
              min={today()}
              onChange={set("date")}
              style={inputStyle(focused.date)}
              {...fb("date")}
            />
          </Field>

          <Field label="الوقت المفضل" required>
            <input
              type="time"
              value={data.time}
              onChange={set("time")}
              style={inputStyle(focused.time)}
              {...fb("time")}
            />
          </Field>
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
        >
          <Field label="عدد المسافرين" required>
            <input
              type="number"
              min={1}
              max={9}
              value={data.passengers}
              onChange={set("passengers")}
              style={inputStyle(focused.passengers)}
              {...fb("passengers")}
            />
          </Field>

          <Field label="درجة السفر">
            <select
              value={data.travelClass}
              onChange={set("travelClass")}
              style={selectStyle(focused.travelClass)}
              {...fb("travelClass")}
            >
              <option value="economy" style={{ background: "#1e293b" }}>
                اقتصادية
              </option>
              <option value="business" style={{ background: "#1e293b" }}>
                رجال أعمال
              </option>
              <option value="first" style={{ background: "#1e293b" }}>
                الأولى
              </option>
            </select>
          </Field>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button onClick={onBack} style={btnSecondary}>
            ← العودة
          </button>
          <button
            onClick={onNext}
            disabled={!valid}
            style={{
              ...btnPrimary,
              flex: 1,
              opacity: valid ? 1 : 0.45,
              cursor: valid ? "pointer" : "not-allowed",
            }}
          >
            التالي ← مراجعة وتأكيد
          </button>
        </div>
      </Card>

      {/* Right: available trips */}
      <Card>
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: C.text,
            marginBottom: 6,
          }}
        >
          الرحلات المتاحة
        </div>
        <div style={{ fontSize: 12, color: C.textDim, marginBottom: 20 }}>
          {mockTrips.length > 0
            ? `${data.from} ← ${data.to} · ${data.date}`
            : "أكمل بيانات الرحلة لعرض الخيارات المتاحة"}
        </div>

        {mockTrips.length === 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: 260,
              color: C.textDim,
              gap: 12,
            }}
          >
            <div style={{ fontSize: 40, opacity: 0.4 }}>🔍</div>
            <div style={{ fontSize: 13 }}>حدد الحقول للبحث عن رحلات</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {mockTrips.map((trip) => {
              const selected = data.selectedTrip === trip.id;
              return (
                <button
                  key={trip.id}
                  onClick={() =>
                    onChange({ ...data, selectedTrip: trip.id, time: trip.dep })
                  }
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: selected ? C.blueDim : "rgba(255,255,255,0.04)",
                    border: `1px solid ${selected ? C.blue : C.border}`,
                    borderRadius: 12,
                    padding: "14px 16px",
                    cursor: "pointer",
                    textAlign: "right",
                    transition: "all 0.15s",
                    width: "100%",
                    fontFamily: "'Cairo', 'Segoe UI', sans-serif",
                  }}
                >
                  <div>
                    <div
                      style={{ fontSize: 16, fontWeight: 700, color: C.text }}
                    >
                      {trip.dep}
                      <span
                        style={{
                          color: C.textDim,
                          margin: "0 8px",
                          fontWeight: 400,
                        }}
                      >
                        →
                      </span>
                      {trip.arr}
                    </div>
                    <div
                      style={{ fontSize: 11, color: C.textDim, marginTop: 4 }}
                    >
                      {trip.class} · {trip.seats} مقعد متاح
                    </div>
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div
                      style={{ fontSize: 17, fontWeight: 700, color: C.green }}
                    >
                      {(trip.price * data.passengers).toLocaleString()} ج.م
                    </div>
                    <div
                      style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}
                    >
                      {data.passengers > 1
                        ? `${trip.price} × ${data.passengers}`
                        : "للشخص الواحد"}
                    </div>
                    {selected && (
                      <div
                        style={{
                          fontSize: 11,
                          color: C.blue,
                          marginTop: 4,
                          fontWeight: 700,
                        }}
                      >
                        ✓ محدد
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};

// ── STEP 3: Confirmation ───────────────────────────────────────────
const StepConfirm = ({ customer, ticket, onBack, onConfirm, confirmed }) => {
  const trip = ticket.selectedTrip
    ? [
        { id: "T1", dep: "07:00", arr: "09:30", price: 850 },
        { id: "T2", dep: "10:30", arr: "13:00", price: 1200 },
        { id: "T3", dep: "14:00", arr: "16:30", price: 820 },
        { id: "T4", dep: "18:45", arr: "21:15", price: 950 },
      ].find((t) => t.id === ticket.selectedTrip)
    : null;

  const total = trip ? trip.price * ticket.passengers : "—";
  const bookingRef = `BK-${Math.floor(Math.random() * 900000 + 100000)}`;

  if (confirmed) {
    return (
      <Card style={{ textAlign: "center", padding: "48px 40px" }}>
        {/* Success animation */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: C.greenDim,
            border: `3px solid ${C.green}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            margin: "0 auto 24px",
          }}
        >
          ✓
        </div>
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: C.text,
            marginBottom: 8,
          }}
        >
          تم الحجز بنجاح!
        </div>
        <div style={{ fontSize: 14, color: C.textDim, marginBottom: 28 }}>
          تم تأكيد الحجز وإرسال التفاصيل للعميل
        </div>

        {/* Booking reference */}
        <div
          style={{
            background: C.blueDim,
            border: `1px solid ${C.blue}`,
            borderRadius: 12,
            padding: "16px 24px",
            display: "inline-block",
            marginBottom: 32,
          }}
        >
          <div style={{ fontSize: 11, color: C.textDim, marginBottom: 4 }}>
            رقم الحجز
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: C.blue,
              letterSpacing: 2,
            }}
          >
            {bookingRef}
          </div>
        </div>

        {/* Summary grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            textAlign: "right",
            marginBottom: 32,
          }}
        >
          {[
            ["العميل", customer.name],
            ["رقم الهاتف", customer.phone],
            ["المسار", `${ticket.from} → ${ticket.to}`],
            ["التاريخ", ticket.date],
            ["الشركة", ticket.company],
            ["المسافرون", `${ticket.passengers} مسافر`],
            [
              "الإجمالي",
              `${typeof total === "number" ? total.toLocaleString() : total} ج.م`,
            ],
            ["الحالة", "مؤكد ✓"],
          ].map(([l, v]) => (
            <div
              key={l}
              style={{
                background: "rgba(255,255,255,0.04)",
                borderRadius: 8,
                padding: "10px 14px",
              }}
            >
              <div style={{ fontSize: 11, color: C.textDim }}>{l}</div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: C.text,
                  marginTop: 3,
                }}
              >
                {v}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          <button
            style={{ ...btnPrimary }}
            onClick={() => window.location.reload()}
          >
            🆕 حجز جديد
          </button>
          <button style={btnSecondary}>🖨️ طباعة</button>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: C.text,
          marginBottom: 24,
        }}
      >
        مراجعة وتأكيد الحجز
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          marginBottom: 28,
        }}
      >
        {/* Customer summary */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            borderRadius: 12,
            padding: "18px 20px",
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: C.textMid,
              marginBottom: 14,
              letterSpacing: 0.5,
            }}
          >
            👤 بيانات العميل
          </div>
          {[
            ["الاسم", customer.name],
            ["الهاتف", customer.phone],
            ["الرقم القومي", customer.nationalId],
            ...(customer.email ? [["البريد", customer.email]] : []),
          ].map(([l, v]) => (
            <div
              key={l}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "7px 0",
                borderBottom: `1px solid ${C.border}`,
              }}
            >
              <span style={{ fontSize: 12, color: C.textDim }}>{l}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>
                {v}
              </span>
            </div>
          ))}
        </div>

        {/* Ticket summary */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            borderRadius: 12,
            padding: "18px 20px",
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: C.textMid,
              marginBottom: 14,
              letterSpacing: 0.5,
            }}
          >
            🎫 تفاصيل الرحلة
          </div>
          {[
            [
              "وسيلة النقل",
              TRANSPORT_TYPES.find((t) => t.id === ticket.type)?.label ||
                ticket.type,
            ],
            ["الشركة", ticket.company],
            ["من", ticket.from],
            ["إلى", ticket.to],
            ["التاريخ", ticket.date],
            ["وقت المغادرة", trip ? trip.dep : ticket.time],
            ["المسافرون", `${ticket.passengers} مسافر`],
            [
              "الدرجة",
              ticket.travelClass === "economy"
                ? "اقتصادية"
                : ticket.travelClass === "business"
                  ? "رجال أعمال"
                  : "الأولى",
            ],
          ].map(([l, v]) => (
            <div
              key={l}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "7px 0",
                borderBottom: `1px solid ${C.border}`,
              }}
            >
              <span style={{ fontSize: 12, color: C.textDim }}>{l}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: C.greenDim,
          border: `1px solid rgba(16,185,129,0.25)`,
          borderRadius: 12,
          padding: "16px 22px",
          marginBottom: 24,
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>
          الإجمالي المستحق
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: C.green }}>
          {typeof total === "number" ? total.toLocaleString() : "—"} ج.م
        </div>
      </div>

      {/* Warning if no trip selected */}
      {!ticket.selectedTrip && (
        <div
          style={{
            background: "rgba(245,158,11,0.1)",
            border: "1px solid rgba(245,158,11,0.25)",
            borderRadius: 8,
            padding: "10px 14px",
            fontSize: 12,
            color: C.amber,
            marginBottom: 18,
          }}
        >
          ⚠️ لم يتم اختيار رحلة محددة. سيتم الحجز بناءً على الوقت المفضل.
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={onBack} style={btnSecondary}>
          ← تعديل
        </button>
        <button onClick={onConfirm} style={{ ...btnPrimary, flex: 1 }}>
          ✅ تأكيد الحجز نهائياً
        </button>
      </div>
    </Card>
  );
};

// ── MAIN EXPORT ────────────────────────────────────────────────────
export const CallCenterModule = () => {
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    nationalId: "",
    email: "",
    notes: "",
  });

  const [ticket, setTicket] = useState({
    type: "",
    company: "",
    from: "",
    to: "",
    date: "",
    time: "",
    passengers: 1,
    travelClass: "economy",
    selectedTrip: null,
  });

  const handleConfirm = () => setConfirmed(true);

  return (
    <div style={{ padding: "24px 28px" }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: C.text, margin: 0 }}>
          📞 مركز الاتصال — حجز مُساعَد
        </h2>
        <p style={{ fontSize: 13, color: C.textDim, margin: "6px 0 0" }}>
          خدمة الحجز عبر الهاتف لموظفي مركز الاتصال
        </p>
      </div>

      {/* Step bar */}
      <StepBar step={step} />

      {/* Step content */}
      {step === 1 && (
        <StepCustomer
          data={customer}
          onChange={setCustomer}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <StepTicket
          data={ticket}
          onChange={setTicket}
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <StepConfirm
          customer={customer}
          ticket={ticket}
          onBack={() => setStep(2)}
          onConfirm={handleConfirm}
          confirmed={confirmed}
        />
      )}
    </div>
  );
};

export default CallCenterModule;
