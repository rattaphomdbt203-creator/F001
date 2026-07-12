"use client";

export default function MenuCard({ name, price, desc, tag }) {
  const isHot = tag === "Hot";

  return (
    <div
      style={{
        background: "linear-gradient(145deg, #FFFBF2, #FDF6E3)",
        borderRadius: "16px",
        padding: "1.75rem",
        boxShadow: "0 4px 20px rgba(44, 26, 14, 0.1)",
        border: "1px solid rgba(201, 168, 76, 0.2)",
        transition: "all 0.35s ease",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 16px 40px rgba(44, 26, 14, 0.2)";
        e.currentTarget.style.borderColor = "rgba(201, 168, 76, 0.5)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(44, 26, 14, 0.1)";
        e.currentTarget.style.borderColor = "rgba(201, 168, 76, 0.2)";
      }}
    >
      {/* Top gold accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: isHot
            ? "linear-gradient(90deg, #C9A84C, #E8C96D, #C9A84C)"
            : "linear-gradient(90deg, #4A9B8C, #6EC6B8, #4A9B8C)",
        }}
      />

      {/* Header row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "0.75rem",
          gap: "0.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span style={{ fontSize: "1.4rem" }}>{isHot ? "☕" : "🧊"}</span>
          <h2
            style={{
              fontFamily: "'Noto Serif Thai', serif",
              fontWeight: 700,
              fontSize: "1.15rem",
              color: "#2C1A0E",
              lineHeight: 1.2,
            }}
          >
            {name}
          </h2>
        </div>

        {/* Tag badge */}
        <span
          style={{
            display: "inline-block",
            padding: "0.25rem 0.75rem",
            borderRadius: "20px",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            flexShrink: 0,
            background: isHot
              ? "rgba(201, 168, 76, 0.15)"
              : "rgba(74, 155, 140, 0.15)",
            color: isHot ? "#9B7A28" : "#2E7D72",
            border: `1px solid ${isHot ? "rgba(201,168,76,0.4)" : "rgba(74,155,140,0.4)"}`,
          }}
        >
          {isHot ? "🔥 ร้อน" : "❄️ เย็น"}
        </span>
      </div>

      {/* Description */}
      <p
        style={{
          color: "#7C4A2A",
          fontSize: "0.9rem",
          lineHeight: 1.6,
          marginBottom: "1.25rem",
          opacity: 0.85,
        }}
      >
        {desc}
      </p>

      {/* Divider */}
      <div
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)",
          marginBottom: "1rem",
        }}
      />

      {/* Price + Order row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <span
            style={{
              fontSize: "1.4rem",
              fontWeight: 800,
              color: "#C9A84C",
              fontFamily: "'Noto Serif Thai', serif",
            }}
          >
            ฿{price}
          </span>
          <span style={{ color: "#8B6E52", fontSize: "0.8rem", marginLeft: "4px" }}>/ แก้ว</span>
        </div>

        <button
          style={{
            background: "linear-gradient(135deg, #C9A84C, #9B7A28)",
            color: "#FDF6E3",
            border: "none",
            borderRadius: "25px",
            padding: "0.4rem 1.1rem",
            fontSize: "0.8rem",
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.2s ease",
            letterSpacing: "0.05em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(201, 168, 76, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          สั่งเลย
        </button>
      </div>
    </div>
  );
}