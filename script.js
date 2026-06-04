// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const PRICES = {
  PS4: { hour: 15, match: 5 },
  PS5: { hour: 30, match: 10 },
};

const INITIAL_DEVICES = [
  { id: 1, name: "Screen 1", type: "PS4", status: "available", session: null },
  { id: 2, name: "Screen 2", type: "PS4", status: "available", session: null },
  { id: 3, name: "Screen 3", type: "PS4", status: "available", session: null },
  { id: 4, name: "Screen 4", type: "PS4", status: "available", session: null },
  { id: 5, name: "Screen 5", type: "PS4", status: "available", session: null },
  { id: 6, name: "Screen 6", type: "PS4", status: "available", session: null },
  { id: 7, name: "PS5",      type: "PS5", status: "available", session: null },
];

// ─── ICONS ────────────────────────────────────────────────────────────────────
const PSIcon = ({ type, size = 28 }) => {
  if (type === "PS5") {
    return React.createElement(
      "svg",
      { width: size, height: size, viewBox: "0 0 100 100", fill: "none" },
      React.createElement("rect", { x: "10", y: "30", width: "80", height: "40", rx: "8", fill: "currentColor", opacity: "0.15" }),
      React.createElement("text", { x: "50", y: "57", textAnchor: "middle", fontSize: "22", fontWeight: "900", fill: "currentColor", fontFamily: "monospace" }, "PS5"),
      React.createElement("circle", { cx: "75", cy: "70", r: "5", fill: "currentColor", opacity: "0.6" }),
      React.createElement("circle", { cx: "88", cy: "60", r: "4", fill: "currentColor", opacity: "0.5" })
    );
  } else {
    return React.createElement(
      "svg",
      { width: size, height: size, viewBox: "0 0 100 100", fill: "none" },
      React.createElement("rect", { x: "10", y: "30", width: "80", height: "40", rx: "8", fill: "currentColor", opacity: "0.15" }),
      React.createElement("text", { x: "50", y: "57", textAnchor: "middle", fontSize: "22", fontWeight: "900", fill: "currentColor", fontFamily: "monospace" }, "PS4"),
      React.createElement("circle", { cx: "75", cy: "70", r: "5", fill: "currentColor", opacity: "0.6" })
    );
  }
};

const IconClock = () => React.createElement(
  "svg",
  { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round" },
  React.createElement("circle", { cx: "12", cy: "12", r: "10" }),
  React.createElement("polyline", { points: "12 6 12 12 16 14" })
);

const IconGamepad = () => React.createElement(
  "svg",
  { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" },
  React.createElement("rect", { x: "2", y: "6", width: "20", height: "12", rx: "3" }),
  React.createElement("line", { x1: "8", y1: "12", x2: "12", y2: "12" }),
  React.createElement("line", { x1: "10", y1: "10", x2: "10", y2: "14" }),
  React.createElement("circle", { cx: "16", cy: "11", r: "1", fill: "currentColor" }),
  React.createElement("circle", { cx: "18", cy: "13", r: "1", fill: "currentColor" })
);

const IconX = () => React.createElement(
  "svg",
  { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round" },
  React.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
  React.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
);

const IconLogout = () => React.createElement(
  "svg",
  { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" },
  React.createElement("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
  React.createElement("polyline", { points: "16 17 21 12 16 7" }),
  React.createElement("line", { x1: "21", y1: "12", x2: "9", y2: "12" })
);

const IconCheck = () => React.createElement(
  "svg",
  { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round" },
  React.createElement("polyline", { points: "20 6 9 17 4 12" })
);

const IconAlert = () => React.createElement(
  "svg",
  { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round" },
  React.createElement("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
  React.createElement("line", { x1: "12", y1: "9", x2: "12", y2: "13" }),
  React.createElement("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" })
);

const IconCoffee = () => React.createElement(
  "svg",
  { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
  React.createElement("path", { d: "M18 8h1a4 4 0 0 1 0 8h-1" }),
  React.createElement("path", { d: "M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" }),
  React.createElement("line", { x1: "6", y1: "2", x2: "6", y2: "4" }),
  React.createElement("line", { x1: "10", y1: "2", x2: "10", y2: "4" }),
  React.createElement("line", { x1: "14", y1: "2", x2: "14", y2: "4" })
);

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const formatTime = (seconds) => {
  const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${h}:${m}:${s}`;
};

const calcHourlyPrice = (type, seconds) => {
  const rate = PRICES[type].hour;
  return parseFloat(((seconds / 3600) * rate).toFixed(2));
};

// ─── TOAST ────────────────────────────────────────────────────────────────────
let toastId = 0;
const ToastContainer = ({ toasts, onRemove }) => {
  return React.createElement(
    "div",
    {
      style: {
        position: "fixed", top: 24, right: 24, zIndex: 9999,
        display: "flex", flexDirection: "column", gap: 10, pointerEvents: "none",
      }
    },
    toasts.map(t => React.createElement(
      "div",
      {
        key: t.id,
        style: {
          display: "flex", alignItems: "center", gap: 10,
          padding: "12px 18px", borderRadius: 12, minWidth: 280, maxWidth: 360,
          background: t.type === "success" ? "rgba(16,185,129,0.15)" :
                      t.type === "error"   ? "rgba(239,68,68,0.15)"   :
                                             "rgba(99,102,241,0.15)",
          border: `1px solid ${t.type === "success" ? "rgba(16,185,129,0.4)" :
                                t.type === "error"   ? "rgba(239,68,68,0.4)"  :
                                                       "rgba(99,102,241,0.4)"}`,
          backdropFilter: "blur(16px)",
          color: "#f1f5f9",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          animation: "slideIn 0.3s ease",
          pointerEvents: "auto",
        }
      },
      React.createElement(
        "span",
        { style: { color: t.type === "success" ? "#10b981" : t.type === "error" ? "#ef4444" : "#818cf8" } },
        t.type === "success" ? React.createElement(IconCheck, null) : React.createElement(IconAlert, null)
      ),
      React.createElement("span", { style: { fontSize: 14, fontWeight: 500 } }, t.message)
    ))
  );
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = () => {
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (username === "admin" && password === "123") {
        onLogin();
      } else {
        setError("اسم المستخدم أو كلمة المرور غير صحيحة");
        setLoading(false);
      }
    }, 900);
  };

  return React.createElement(
    "div",
    {
      style: {
        minHeight: "100vh", background: "#070b14",
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
      }
    },
    React.createElement("div", {
      style: {
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }
    }),
    React.createElement("div", {
      style: {
        position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }
    }),
    React.createElement(
      "div",
      {
        style: {
          position: "relative", zIndex: 1,
          width: "100%", maxWidth: 420, padding: "0 20px",
          animation: "fadeUp 0.6s ease",
        }
      },
      React.createElement(
        "div",
        { style: { textAlign: "center", marginBottom: 40 } },
        React.createElement(
          "div",
          {
            style: {
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 72, height: 72, borderRadius: 20,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: "0 0 40px rgba(99,102,241,0.5)",
              marginBottom: 16,
            }
          },
          React.createElement(IconGamepad, null)
        ),
        React.createElement("h1", {
          style: {
            margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: 2,
            background: "linear-gradient(135deg, #a5b4fc, #818cf8)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }
        }, "CYBER PLAY"),
        React.createElement("p", { style: { margin: "6px 0 0", color: "#64748b", fontSize: 14, letterSpacing: 1 } }, "MANAGEMENT SYSTEM")
      ),
      React.createElement(
        "div",
        {
          style: {
            background: "rgba(15,23,42,0.8)", border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: 20, padding: 36, backdropFilter: "blur(20px)",
            boxShadow: "0 25px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
          }
        },
        React.createElement("h2", { style: { margin: "0 0 28px", fontSize: 20, fontWeight: 700, color: "#e2e8f0", letterSpacing: 0.5 } }, "تسجيل الدخول"),
        React.createElement(
          "div",
          { style: { marginBottom: 18 } },
          React.createElement("label", { style: { display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 8, fontWeight: 500, letterSpacing: 0.5 } }, "اسم المستخدم"),
          React.createElement("input", {
            value: username,
            onChange: e => setUsername(e.target.value),
            onKeyDown: e => e.key === "Enter" && handleSubmit(),
            placeholder: "admin",
            style: {
              width: "100%", padding: "12px 16px", borderRadius: 10,
              background: "rgba(30,41,59,0.8)", border: "1px solid rgba(99,102,241,0.2)",
              color: "#f1f5f9", fontSize: 15, outline: "none", boxSizing: "border-box",
              transition: "border-color 0.2s",
            }
          })
        ),
        React.createElement(
          "div",
          { style: { marginBottom: 24 } },
          React.createElement("label", { style: { display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 8, fontWeight: 500, letterSpacing: 0.5 } }, "كلمة المرور"),
          React.createElement("input", {
            type: "password",
            value: password,
            onChange: e => setPassword(e.target.value),
            onKeyDown: e => e.key === "Enter" && handleSubmit(),
            placeholder: "••••••",
            style: {
              width: "100%", padding: "12px 16px", borderRadius: 10,
              background: "rgba(30,41,59,0.8)", border: "1px solid rgba(99,102,241,0.2)",
              color: "#f1f5f9", fontSize: 15, outline: "none", boxSizing: "border-box",
            }
          })
        ),
        error && React.createElement(
          "div",
          {
            style: {
              display: "flex", alignItems: "center", gap: 8,
              padding: "10px 14px", borderRadius: 8, marginBottom: 18,
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
              color: "#fca5a5", fontSize: 13,
            }
          },
          React.createElement(IconAlert, null),
          " ",
          error
        ),
        React.createElement(
          "button",
          {
            onClick: handleSubmit,
            disabled: loading,
            style: {
              width: "100%", padding: "14px", borderRadius: 12, border: "none",
              background: loading ? "rgba(99,102,241,0.4)" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff", fontSize: 16, fontWeight: 700, letterSpacing: 1,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 0 20px rgba(99,102,241,0.4)",
              transition: "all 0.2s",
            }
          },
          loading ? "جاري الدخول..." : "دخول →"
        )
      ),
      React.createElement("p", { style: { textAlign: "center", color: "#334155", fontSize: 13, marginTop: 24 } }, "CYBER PLAY © 2026 — All Rights Reserved")
    )
  );
};

// ─── SESSION MODAL ────────────────────────────────────────────────────────────
const SessionModal = ({ device, onClose, onStart, onReset, onEnd, onAddDrink, addToast }) => {
  const [step, setStep] = React.useState("menu"); 
  const [matchCount, setMatchCount] = React.useState("");
  const [drinkPrice, setDrinkPrice] = React.useState("");
  const [confirmReset, setConfirmReset] = React.useState(false);

  const isActive = device.status === "busy";
  const price = PRICES[device.type];

  const handleStart = (mode) => {
    if (mode === "hours") {
      onStart(device.id, "hours", null);
      onClose();
    } else {
      setStep("matchInput");
    }
  };

  const handleMatchConfirm = () => {
    const n = parseInt(matchCount, 10);
    if (!n || n < 1) { addToast("أدخل عدد ماتشات صحيح", "error"); return; }
    onStart(device.id, "matches", n);
    onClose();
  };

  const handleDrinkConfirm = () => {
    const p = parseFloat(drinkPrice);
    if (!p || p <= 0) { addToast("أدخل سعر صحيح للمشروب", "error"); return; }
    onAddDrink(device.id, p);
    setDrinkPrice("");
    setStep("menu");
  };

  const handleEnd = () => {
    onEnd(device.id);
    onClose();
  };

  const handleConfirmReset = () => {
    onReset(device.id);
    onClose();
  };

  const accentColor = device.type === "PS5" ? "#f59e0b" : "#6366f1";
  const accentGlow = device.type === "PS5" ? "rgba(245,158,11,0.3)" : "rgba(99,102,241,0.3)";

  const sessionCost = isActive && device.session
    ? device.session.mode === "hours"
      ? calcHourlyPrice(device.type, device.session.elapsed)
      : device.session.matches * price.match
    : 0;
  
  const drinksCost = isActive && device.session ? device.session.drinksTotal : 0;
  const totalCost = (sessionCost + drinksCost).toFixed(2);

  return React.createElement(
    "div",
    {
      style: {
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20, animation: "fadeIn 0.2s ease",
      },
      onClick: e => e.target === e.currentTarget && onClose()
    },
    React.createElement(
      "div",
      {
        style: {
          width: "100%", maxWidth: 460,
          background: "rgba(10,16,30,0.97)",
          border: `1px solid ${accentColor}40`,
          borderRadius: 24, padding: 32,
          boxShadow: `0 0 60px ${accentGlow}, 0 25px 50px rgba(0,0,0,0.6)`,
          animation: "scaleIn 0.25s ease",
        }
      },
      React.createElement(
        "div",
        { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 } },
        React.createElement(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 14 } },
          React.createElement(
            "div",
            {
              style: {
                width: 48, height: 48, borderRadius: 14,
                background: `${accentColor}20`, border: `1px solid ${accentColor}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: accentColor,
              }
            },
            React.createElement(PSIcon, { type: device.type, size: 26 })
          ),
          React.createElement(
            "div",
            null,
            React.createElement("div", { style: { fontSize: 18, fontWeight: 700, color: "#f1f5f9" } }, device.name),
            React.createElement("div", { style: { fontSize: 13, color: accentColor, fontWeight: 600 } }, device.type)
          )
        ),
        React.createElement(
          "button",
          {
            onClick: onClose,
            style: {
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10, padding: 8, cursor: "pointer", color: "#94a3b8",
              display: "flex", alignItems: "center",
            }
          },
          React.createElement(IconX, null)
        )
      ),
      isActive && device.session && step === "menu" && React.createElement(
        "div",
        {
          style: {
            background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: 14, padding: "16px 20px", marginBottom: 24,
          }
        },
        React.createElement(
          "div",
          { style: { display: "flex", justifyContent: "space-between", marginBottom: 10 } },
          React.createElement("span", { style: { color: "#94a3b8", fontSize: 13 } }, "النظام"),
          React.createElement("span", { style: { color: "#e2e8f0", fontSize: 13, fontWeight: 600 } }, device.session.mode === "hours" ? "نظام الساعات" : "نظام الماتشات")
        ),
        device.session.mode === "hours" && React.createElement(
          "div",
          { style: { display: "flex", justifyContent: "space-between", marginBottom: 10 } },
          React.createElement("span", { style: { color: "#94a3b8", fontSize: 13 } }, "الوقت"),
          React.createElement("span", { style: { color: "#10b981", fontSize: 18, fontWeight: 800, fontFamily: "monospace" } }, formatTime(device.session.elapsed))
        ),
        device.session.mode === "matches" && React.createElement(
          "div",
          { style: { display: "flex", justifyContent: "space-between", marginBottom: 10 } },
          React.createElement("span", { style: { color: "#94a3b8", fontSize: 13 } }, "الماتشات"),
          React.createElement("span", { style: { color: "#f1f5f9", fontSize: 14, fontWeight: 700 } }, device.session.matches, " ماتش")
        ),
        drinksCost > 0 && React.createElement(
          "div",
          { style: { display: "flex", justifyContent: "space-between", marginBottom: 10 } },
          React.createElement("span", { style: { color: "#94a3b8", fontSize: 13 } }, "المشروبات والطلبات"),
          React.createElement("span", { style: { color: "#f59e0b", fontSize: 14, fontWeight: 700 } }, drinksCost.toFixed(2), " جنيه")
        ),
        React.createElement("hr", { style: { border: "none", borderTop: "1px solid rgba(255,255,255,0.08)", margin: "10px 0" } }),
        React.createElement(
          "div",
          { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
          React.createElement("span", { style: { color: "#94a3b8", fontSize: 13 } }, "المبلغ الإجمالي"),
          React.createElement("span", { style: { color: "#10b981", fontSize: 24, fontWeight: 800 } }, totalCost, " جنيه")
        )
      ),
      confirmReset ? React.createElement(
        "div",
        null,
        React.createElement(
          "div",
          {
            style: {
              display: "flex", gap: 12, padding: "14px 16px", borderRadius: 12, marginBottom: 20,
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
              color: "#fca5a5", fontSize: 14, alignItems: "flex-start",
            }
          },
          React.createElement(IconAlert, null),
          React.createElement("span", null, "هل أنت متأكد من إعادة ضبط الجهاز؟ سيتم إنهاء الجلسة الحالية وحذف كل البيانات.")
        ),
        React.createElement(
          "div",
          { style: { display: "flex", gap: 12 } },
          React.createElement("button", {
            onClick: () => setConfirmReset(false),
            style: {
              flex: 1, padding: "12px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.04)", color: "#94a3b8", cursor: "pointer", fontSize: 14, fontWeight: 600,
            }
          }, "إلغاء"),
          React.createElement("button", {
            onClick: handleConfirmReset,
            style: {
              flex: 1, padding: "12px", borderRadius: 12, border: "none",
              background: "linear-gradient(135deg, #ef4444, #dc2626)", color: "#fff",
              cursor: "pointer", fontSize: 14, fontWeight: 700,
              boxShadow: "0 0 20px rgba(239,68,68,0.3)",
            }
          }, "تأكيد الإعادة")
        )
      ) : step === "menu" ? React.createElement(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 12 } },
        !isActive ? React.createElement(
          "button",
          {
            onClick: () => setStep("selectType"),
            style: {
              padding: "14px 20px", borderRadius: 12, border: "none",
              background: `linear-gradient(135deg, ${accentColor}, ${device.type === "PS5" ? "#d97706" : "#8b5cf6"})`,
              color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
              boxShadow: `0 0 24px ${accentGlow}`,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }
          },
          React.createElement("span", null, "▶"),
          " إبداء الجلسة"
        ) : React.createElement(
          React.Fragment,
          null,
          React.createElement(
            "button",
            {
              onClick: () => setStep("drinkInput"),
              style: {
                padding: "14px 20px", borderRadius: 12, border: "1px solid rgba(245,158,11,0.4)",
                background: "rgba(245,158,11,0.08)",
                color: "#f59e0b", fontSize: 15, fontWeight: 700, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                transition: "all 0.2s"
              }
            },
            React.createElement(IconCoffee, null),
            " إضافة مشروب / طلب جديد"
          ),
          React.createElement(
            "button",
            {
              onClick: handleEnd,
              style: {
                padding: "14px 20px", borderRadius: 12, border: "none",
                background: "linear-gradient(135deg, #10b981, #059669)",
                color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
                boxShadow: "0 0 24px rgba(16,185,129,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }
            },
            React.createElement(IconCheck, null),
            " إنهاء الجلسة وتحصيل ",
            totalCost,
            " ج"
          )
        ),
        React.createElement(
          "button",
          {
            onClick: () => setConfirmReset(true),
            style: {
              padding: "14px 20px", borderRadius: 12,
              border: "1px solid rgba(239,68,68,0.3)",
              background: "rgba(239,68,68,0.08)",
              color: "#fca5a5", fontSize: 15, fontWeight: 600, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }
          },
          "↺ إعادة الضبط"
        )
      ) : step === "selectType" ? React.createElement(
        "div",
        null,
        React.createElement("p", { style: { color: "#94a3b8", fontSize: 14, marginBottom: 16, textAlign: "center" } }, "اختر نظام التشغيل"),
        React.createElement(
          "div",
          { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 } },
          React.createElement(
            "button",
            {
              onClick: () => handleStart("hours"),
              style: {
                padding: "20px 12px", borderRadius: 14,
                border: "1px solid rgba(99,102,241,0.3)", background: "rgba(99,102,241,0.08)",
                color: "#a5b4fc", cursor: "pointer", textAlign: "center",
                transition: "all 0.2s",
              }
            },
            React.createElement("div", { style: { fontSize: 28, marginBottom: 8 } }, "⏱"),
            React.createElement("div", { style: { fontSize: 15, fontWeight: 700, marginBottom: 4 } }, "نظام الساعات"),
            React.createElement("div", { style: { fontSize: 12, color: "#64748b" } }, price.hour, " جنيه / ساعة")
          ),
          React.createElement(
            "button",
            {
              onClick: () => handleStart("matches"),
              style: {
                padding: "20px 12px", borderRadius: 14,
                border: "1px solid rgba(245,158,11,0.3)", background: "rgba(245,158,11,0.08)",
                color: "#fcd34d", cursor: "pointer", textAlign: "center",
                transition: "all 0.2s",
              }
            },
            React.createElement("div", { style: { fontSize: 28, marginBottom: 8 } }, "🎮"),
            React.createElement("div", { style: { fontSize: 15, fontWeight: 700, marginBottom: 4 } }, "نظام الماتشات"),
            React.createElement("div", { style: { fontSize: 12, color: "#64748b" } }, price.match, " جنيه / ماتش")
          )
        ),
        React.createElement("button", {
          onClick: () => setStep("menu"),
          style: {
            width: "100%", padding: "10px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)",
            background: "transparent", color: "#64748b", cursor: "pointer", fontSize: 14,
          }
        }, "← رجوع")
      ) : step === "matchInput" ? React.createElement(
        "div",
        null,
        React.createElement("p", { style: { color: "#94a3b8", fontSize: 14, marginBottom: 16 } }, "أدخل عدد الماتشات"),
        React.createElement("input", {
          type: "number",
          min: "1",
          value: matchCount,
          onChange: e => setMatchCount(e.target.value),
          placeholder: "مثال: 5",
          autoFocus: true,
          style: {
            width: "100%", padding: "14px 16px", borderRadius: 10, marginBottom: 12,
            background: "rgba(30,41,59,0.8)", border: "1px solid rgba(99,102,241,0.3)",
            color: "#f1f5f9", fontSize: 20, fontWeight: 700, textAlign: "center",
            outline: "none", boxSizing: "border-box",
          }
        }),
        matchCount && parseInt(matchCount) > 0 && React.createElement(
          "div",
          {
            style: {
              textAlign: "center", marginBottom: 16, padding: "10px",
              background: "rgba(245,158,11,0.08)", borderRadius: 10,
              border: "1px solid rgba(245,158,11,0.2)",
            }
          },
          React.createElement("span", { style: { color: "#fcd34d", fontSize: 20, fontWeight: 800 } }, (parseInt(matchCount) * price.match).toFixed(2), " جنيه"),
          React.createElement("span", { style: { color: "#64748b", fontSize: 13, display: "block" } }, "إجمالي المبلغ")
        ),
        React.createElement(
          "div",
          { style: { display: "flex", gap: 10 } },
          React.createElement("button", {
            onClick: () => setStep("selectType"),
            style: {
              flex: 1, padding: "12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)",
              background: "transparent", color: "#64748b", cursor: "pointer", fontSize: 14,
            }
          }, "← رجوع"),
          React.createElement("button", {
            onClick: handleMatchConfirm,
            style: {
              flex: 2, padding: "12px", borderRadius: 10, border: "none",
              background: "linear-gradient(135deg, #f59e0b, #d97706)",
              color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
              boxShadow: "0 0 20px rgba(245,158,11,0.3)",
            }
          }, "تأكيد وإبداء")
        )
      ) : step === "drinkInput" ? React.createElement(
        "div",
        null,
        React.createElement("p", { style: { color: "#94a3b8", fontSize: 14, marginBottom: 16 } }, "أدخل سعر المشروب أو الطلب بالجنيه"),
        React.createElement("input", {
          type: "number",
          min: "1",
          value: drinkPrice,
          onChange: e => setDrinkPrice(e.target.value),
          placeholder: "مثال: 15",
          autoFocus: true,
          style: {
            width: "100%", padding: "14px 16px", borderRadius: 10, marginBottom: 16,
            background: "rgba(30,41,59,0.8)", border: "1px solid rgba(245,158,11,0.3)",
            color: "#f1f5f9", fontSize: 22, fontWeight: 800, textAlign: "center",
            outline: "none", boxSizing: "border-box",
          }
        }),
        React.createElement(
          "div",
          { style: { display: "flex", gap: 10 } },
          React.createElement("button", {
            onClick: () => setStep("menu"),
            style: {
              flex: 1, padding: "12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)",
              background: "transparent", color: "#64748b", cursor: "pointer", fontSize: 14,
            }
          }, "إلغاء"),
          React.createElement("button", {
            onClick: handleDrinkConfirm,
            style: {
              flex: 2, padding: "12px", borderRadius: 10, border: "none",
              background: "linear-gradient(135deg, #f59e0b, #d97706)",
              color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
              boxShadow: "0 0 20px rgba(245,158,11,0.3)",
            }
          }, "تأكيد الإضافة")
        )
      ) : null
    )
  );
};

// ─── DEVICE CARD ──────────────────────────────────────────────────────────────
const DeviceCard = ({ device, onClick, index }) => {
  const isPS5 = device.type === "PS5";
  const isBusy = device.status === "busy";
  const accentColor = isPS5 ? "#f59e0b" : "#6366f1";
  const accentGlow = isPS5 ? "rgba(245,158,11,0.2)" : "rgba(99,102,241,0.2)";

  const price = PRICES[device.type];
  const sessionCost = isBusy && device.session
    ? device.session.mode === "hours"
      ? calcHourlyPrice(device.type, device.session.elapsed)
      : device.session.matches * price.match
    : 0;
    
  const drinksCost = isBusy && device.session ? device.session.drinksTotal : 0;
  const currentCost = (sessionCost + drinksCost).toFixed(2);

  return React.createElement(
    "div",
    {
      onClick: () => onClick(device),
      onMouseEnter: e => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = `0 8px 32px ${accentGlow}`;
        e.currentTarget.style.borderColor = accentColor + "60";
      },
      onMouseLeave: e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = isBusy ? `0 0 30px ${accentGlow}` : "none";
        e.currentTarget.style.borderColor = isBusy ? accentColor + "50" : "rgba(255,255,255,0.06)";
      },
      style: {
        background: isBusy ? `linear-gradient(135deg, rgba(15,23,42,0.95), rgba(15,23,42,0.85))` : "rgba(15,23,42,0.6)",
        border: `1px solid ${isBusy ? accentColor + "50" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 20, padding: "22px 20px", cursor: "pointer",
        transition: "all 0.3s ease",
        position: "relative", overflow: "hidden",
        boxShadow: isBusy ? `0 0 30px ${accentGlow}` : "none",
        animation: `fadeUp 0.5s ease ${index * 0.07}s both`,
      }
    },
    isBusy && React.createElement("div", {
      style: {
        position: "absolute", top: 16, right: 16,
        width: 10, height: 10, borderRadius: "50%",
        background: "#10b981",
        animation: "pulse 2s infinite",
      }
    }),
    React.createElement("div", {
      style: {
        position: "absolute", top: -30, right: -30, width: 100, height: 100,
        borderRadius: "50%", background: accentColor,
        opacity: isBusy ? 0.08 : 0.03, pointerEvents: "none",
      }
    }),
    React.createElement(
      "div",
      { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 } },
      React.createElement(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 10, color: accentColor } },
        React.createElement(PSIcon, { type: device.type, size: 24 }),
        React.createElement("span", {
          style: {
            fontSize: 11, fontWeight: 700, letterSpacing: 1.5,
            padding: "3px 8px", borderRadius: 6,
            background: `${accentColor}18`, border: `1px solid ${accentColor}30`,
          }
        }, device.type)
      ),
      React.createElement("span", {
        style: {
          fontSize: 11, fontWeight: 700, letterSpacing: 1, padding: "3px 10px", borderRadius: 20,
          background: isBusy ? "rgba(16,185,129,0.15)" : "rgba(100,116,139,0.15)",
          border: `1px solid ${isBusy ? "rgba(16,185,129,0.3)" : "rgba(100,116,139,0.2)"}`,
          color: isBusy ? "#10b981" : "#94a3b8",
        }
      }, isBusy ? "مشغول" : "متاح")
    ),
    React.createElement("h3", { style: { margin: "0 0 14px", fontSize: 20, fontWeight: 800, color: "#f1f5f9", letterSpacing: 0.5 } }, device.name),
    isBusy && device.session ? React.createElement(
      "div",
      { style: { display: "flex", flexDirection: "column", gap: 8 } },
      React.createElement(
        "div",
        { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        React.createElement(
          "span",
          { style: { color: "#64748b", fontSize: 12, display: "flex", alignItems: "center", gap: 5 } },
          React.createElement(IconClock, null),
          " ",
          device.session.mode === "hours" ? "الوقت" : "الماتشات"
        ),
        React.createElement("span", { style: { color: "#e2e8f0", fontSize: 13, fontFamily: "monospace", fontWeight: 700 } }, device.session.mode === "hours" ? formatTime(device.session.elapsed) : `${device.session.matches} ماتش`)
      ),
      device.session.drinksTotal > 0 && React.createElement(
        "div",
        { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        React.createElement(
          "span",
          { style: { color: "#64748b", fontSize: 12, display: "flex", alignItems: "center", gap: 5 } },
          React.createElement(IconCoffee, null),
          " المشروبات"
        ),
        React.createElement("span", { style: { color: "#f59e0b", fontSize: 13, fontWeight: 700 } }, device.session.drinksTotal.toFixed(2), " ج")
      ),
      React.createElement(
        "div",
        { style: { display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 4, borderTop: "1px solid rgba(255,255,255,0.04)" } },
        React.createElement("span", { style: { color: "#64748b", fontSize: 12 } }, "المبلغ الإجمالي"),
        React.createElement("span", { style: { color: "#10b981", fontSize: 18, fontWeight: 800 } }, currentCost, " ج")
      )
    ) : React.createElement(
      "div",
      { style: { color: "#334155", fontSize: 13, paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.04)" } },
      React.createElement(
        "span",
        { style: { display: "flex", alignItems: "center", gap: 6 } },
        React.createElement(IconGamepad, null),
        React.createElement("span", null, "جاهز للتشغيل — ", isPS5 ? "30ج/ساعة | 10ج/ماتش" : "15ج/ساعة | 5ج/ماتش")
      )
    )
  );
};

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
const Dashboard = ({ onLogout }) => {
  const [devices, setDevices] = React.useState(INITIAL_DEVICES);
  const [selectedDevice, setSelectedDevice] = React.useState(null);
  const [toasts, setToasts] = React.useState([]);
  const tickRef = React.useRef(null);

  const addToast = React.useCallback((message, type = "info") => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  React.useEffect(() => {
    tickRef.current = setInterval(() => {
      setDevices(prev => prev.map(d => {
        if (d.status === "busy" && d.session && d.session.mode === "hours") {
          return { ...d, session: { ...d.session, elapsed: d.session.elapsed + 1 } };
        }
        return d;
      }));
    }, 1000);
    return () => clearInterval(tickRef.current);
  }, []);

  const startSession = (id, mode, matches) => {
    setDevices(prev => prev.map(d => d.id === id ? {
      ...d, status: "busy",
      session: { mode, elapsed: 0, matches: matches || 0, drinksTotal: 0, startTime: Date.now() },
    } : d));
    addToast("تم إبداء الجلسة بنجاح ✓", "success");
  };

  const addDrinkToDevice = (id, price) => {
    setDevices(prev => prev.map(d => {
      if (d.id === id && d.session) {
        return {
          ...d,
          session: {
            ...d.session,
            drinksTotal: d.session.drinksTotal + price
          }
        };
      }
      return d;
    }));
    addToast(`تم إضافة طلب بقيمة ${price} جنيه ✓`, "success");
  };

  const endSession = (id) => {
    const device = devices.find(d => d.id === id);
    if (!device?.session) return;
    const price = PRICES[device.type];
    const sessionCost = device.session.mode === "hours"
      ? calcHourlyPrice(device.type, device.session.elapsed)
      : device.session.matches * price.match;
    
    const total = (sessionCost + device.session.drinksTotal).toFixed(2);
    
    addToast(`تم إنهاء الجلسة — الإجمالي المحصل: ${total} جنيه`, "success");
    setDevices(prev => prev.map(d => d.id === id ? { ...d, status: "available", session: null } : d));
  };

  const resetDevice = (id) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, status: "available", session: null } : d));
    addToast("تم إعادة ضبط الجهاز", "info");
  };

  const busyCount = devices.filter(d => d.status === "busy").length;
  const availableCount = devices.filter(d => d.status === "available").length;
  
  const totalRevenue = devices
    .filter(d => d.status === "busy" && d.session)
    .reduce((sum, d) => {
      const price = PRICES[d.type];
      const sessionCost = d.session.mode === "hours"
        ? calcHourlyPrice(d.type, d.session.elapsed)
        : d.session.matches * price.match;
      return sum + sessionCost + d.session.drinksTotal;
    }, 0);

  const selectedWithLatest = selectedDevice
    ? devices.find(d => d.id === selectedDevice.id)
    : null;

  return React.createElement(
    "div",
    {
      style: {
        minHeight: "100vh", background: "#070b14",
        color: "#f1f5f9", direction: "rtl",
      }
    },
    React.createElement("div", {
      style: {
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }
    }),
    React.createElement(
      "nav",
      {
        style: {
          position: "sticky", top: 0, zIndex: 100,
          background: "rgba(7,11,20,0.9)", backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(99,102,241,0.12)",
          padding: "0 28px", height: 64,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }
      },
      React.createElement(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 12 } },
        React.createElement(
          "div",
          {
            style: {
              width: 38, height: 38, borderRadius: 10,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(99,102,241,0.4)",
            }
          },
          React.createElement(IconGamepad, null)
        ),
        React.createElement(
          "div",
          null,
          React.createElement("div", { style: { fontWeight: 800, fontSize: 17, letterSpacing: 1, background: "linear-gradient(135deg, #a5b4fc, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" } }, "CYBER PLAY"),
          React.createElement("div", { style: { fontSize: 10, color: "#475569", letterSpacing: 2 } }, "MANAGEMENT SYSTEM")
        )
      ),
      React.createElement(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 20 } },
        React.createElement(
          "div",
          { style: { display: "flex", gap: 16, fontSize: 13 } },
          React.createElement(
            "div",
            { style: { textAlign: "center" } },
            React.createElement("div", { style: { color: "#10b981", fontWeight: 800, fontSize: 20, lineHeight: 1 } }, busyCount),
            React.createElement("div", { style: { color: "#475569", fontSize: 11 } }, "مشغول")
          ),
          React.createElement("div", { style: { width: 1, background: "rgba(255,255,255,0.07)" } }),
          React.createElement(
            "div",
            { style: { textAlign: "center" } },
            React.createElement("div", { style: { color: "#6366f1", fontWeight: 800, fontSize: 20, lineHeight: 1 } }, availableCount),
            React.createElement("div", { style: { color: "#475569", fontSize: 11 } }, "متاح")
          ),
          React.createElement("div", { style: { width: 1, background: "rgba(255,255,255,0.07)" } }),
          React.createElement(
            "div",
            { style: { textAlign: "center" } },
            React.createElement("div", { style: { color: "#f59e0b", fontWeight: 800, fontSize: 20, lineHeight: 1 } }, totalRevenue.toFixed(0)),
            React.createElement("div", { style: { color: "#475569", fontSize: 11 } }, "إيراد ج")
          )
        ),
        React.createElement(
          "button",
          {
            onClick: onLogout,
            style: {
              display: "flex", alignItems: "center", gap: 8,
              padding: "8px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.04)", color: "#94a3b8",
              cursor: "pointer", fontSize: 13, fontWeight: 600,
              transition: "all 0.2s",
            }
          },
          React.createElement(IconLogout, null),
          " خروج"
        )
      )
    ),
    React.createElement(
      "main",
      { style: { maxWidth: 1200, margin: "0 auto", padding: "32px 24px" } },
      React.createElement(
        "div",
        { style: { marginBottom: 32, animation: "fadeUp 0.5s ease" } },
        React.createElement("h1", { style: { margin: 0, fontSize: 26, fontWeight: 800, color: "#e2e8f0" } }, "لوحة التحكم"),
        React.createElement("p", { style: { margin: "4px 0 0", color: "#475569", fontSize: 14 } }, "إدارة أجهزة البلايستيشن والسيشنات الحالية")
      ),
      React.createElement(
        "div",
        {
          style: {
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 16, marginBottom: 36, animation: "fadeUp 0.5s ease 0.1s both",
          }
        },
        [
          { label: "إجمالي الأجهزة", value: devices.length, color: "#6366f1", icon: "🎮" },
          { label: "قيد التشغيل", value: busyCount, color: "#10b981", icon: "⚡" },
          { label: "الأجهزة المتاحة", value: availableCount, color: "#818cf8", icon: "✓" },
          { label: "إمساكية الإيراد", value: `${totalRevenue.toFixed(2)} ج`, color: "#f59e0b", icon: "💰" },
        ].map((s, i) => React.createElement(
          "div",
          {
            key: i,
            style: {
              background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 16, padding: "18px 20px",
              borderTop: `2px solid ${s.color}40`,
            }
          },
          React.createElement(
            "div",
            { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 } },
            React.createElement("span", { style: { fontSize: 22 } }, s.icon)
          ),
          React.createElement("div", { style: { fontSize: 26, fontWeight: 800, color: s.color } }, s.value),
          React.createElement("div", { style: { fontSize: 12, color: "#475569", marginTop: 2 } }, s.label)
        ))
      ),
      React.createElement(
        "div",
        null,
        React.createElement("h2", { style: { fontSize: 16, fontWeight: 700, color: "#475569", letterSpacing: 1, marginBottom: 16, textTransform: "uppercase" } }, "الأجهزة"),
        React.createElement(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 18,
            }
          },
          devices.map((device, i) => React.createElement(DeviceCard, { key: device.id, device: device, onClick: setSelectedDevice, index: i }))
        )
      )
    ),
    selectedWithLatest && React.createElement(SessionModal, {
      device: selectedWithLatest,
      onClose: () => setSelectedDevice(null),
      onStart: startSession,
      onEnd: endSession,
      onReset: resetDevice,
      onAddDrink: addDrinkToDevice,
      addToast: addToast,
    }),
    React.createElement(ToastContainer, { toasts: toasts })
  );
};

// ─── MAIN ENGINE APPLICATION ──────────────────────────────────────────────────
function MainApp() {
  const [loggedIn, setLoggedIn] = React.useState(false);
  return loggedIn 
    ? React.createElement(Dashboard, { onLogout: () => setLoggedIn(false) }) 
    : React.createElement(LoginScreen, { onLogin: () => setLoggedIn(true) });
}

// ─── INITIALIZATION (BROWSER RENDERING) ──────────────────────────────────────
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(React.createElement(MainApp));
}
