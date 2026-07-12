"use client";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #2C1A0E 0%, #4A2E17 40%, #7C4A2A 75%, #9B7A28 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "6rem 2rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background circles */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          left: "-8%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Thai decorative top ornament */}
      <div style={{ marginBottom: "1.5rem", opacity: 0.6 }}>
        <span style={{ color: "#C9A84C", fontSize: "2rem", letterSpacing: "0.5rem" }}>
          ✦ ✦ ✦
        </span>
      </div>

      {/* Subtitle label */}
      <div
        style={{
          display: "inline-block",
          border: "1px solid rgba(201, 168, 76, 0.5)",
          borderRadius: "30px",
          padding: "0.35rem 1.2rem",
          marginBottom: "1.5rem",
          color: "#E8C96D",
          fontSize: "0.8rem",
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          background: "rgba(201, 168, 76, 0.1)",
        }}
      >
        ✨ ร้านกาแฟสไตล์ไทยโบราณ
      </div>

      {/* Main title */}
      <h1
        style={{
          fontFamily: "'Noto Serif Thai', serif",
          fontWeight: 900,
          fontSize: "clamp(3rem, 8vw, 6rem)",
          background: "linear-gradient(135deg, #FDF6E3 0%, #E8C96D 50%, #C9A84C 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1.1,
          marginBottom: "0.5rem",
          letterSpacing: "0.03em",
        }}
      >
        จันทร์ฉาย คาเฟ่
      </h1>

      {/* English subtitle */}
      <div
        style={{
          color: "#C9A84C",
          fontSize: "1rem",
          letterSpacing: "0.4em",
          marginBottom: "1.5rem",
          opacity: 0.8,
        }}
      >
        JANCHAI CAFÉ
      </div>

      {/* Tagline */}
      <p
        style={{
          color: "#F5E6C8",
          fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
          lineHeight: 1.8,
          maxWidth: "580px",
          marginBottom: "0.8rem",
          fontWeight: 300,
        }}
      >
        กาแฟรสเข้มข้น บรรยากาศอบอุ่น <br />
        ราวกับนั่งอยู่ในบ้านไทยโบราณที่คุณรัก
      </p>

      <p
        style={{
          color: "#C9A84C",
          fontSize: "0.95rem",
          marginBottom: "3rem",
          fontStyle: "italic",
          opacity: 0.85,
        }}
      >
        "ทุกแก้ว ทุกเรื่องราว ทุกวันที่ดี"
      </p>

      {/* Decorative divider */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
        <div style={{ width: "60px", height: "1px", background: "rgba(201,168,76,0.5)" }} />
        <span style={{ color: "#C9A84C", fontSize: "1.2rem" }}>❧</span>
        <div style={{ width: "60px", height: "1px", background: "rgba(201,168,76,0.5)" }} />
      </div>

      {/* CTA Buttons */}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <a
          href="#menu"
          style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #C9A84C, #9B7A28)",
            color: "#FDF6E3",
            padding: "0.9rem 2.5rem",
            borderRadius: "50px",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "1.05rem",
            boxShadow: "0 8px 30px rgba(201, 168, 76, 0.4)",
            transition: "all 0.3s ease",
            border: "1px solid rgba(201, 168, 76, 0.3)",
            letterSpacing: "0.05em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
            e.currentTarget.style.boxShadow = "0 14px 40px rgba(201, 168, 76, 0.55)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 8px 30px rgba(201, 168, 76, 0.4)";
          }}
        >
          ☕ ดูเมนูเลย
        </a>

        <a
          href="#contact"
          style={{
            display: "inline-block",
            background: "transparent",
            color: "#E8C96D",
            padding: "0.9rem 2.5rem",
            borderRadius: "50px",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "1.05rem",
            border: "1px solid rgba(201, 168, 76, 0.5)",
            transition: "all 0.3s ease",
            letterSpacing: "0.05em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(201, 168, 76, 0.15)";
            e.currentTarget.style.transform = "translateY(-3px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          📍 หาเราได้ที่
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          opacity: 0.5,
          animation: "float 2.5s ease-in-out infinite",
        }}
      >
        <span style={{ color: "#C9A84C", fontSize: "0.75rem", letterSpacing: "0.15em" }}>เลื่อนลง</span>
        <div style={{ color: "#C9A84C", fontSize: "1.2rem" }}>↓</div>
      </div>
    </section>
  );
}