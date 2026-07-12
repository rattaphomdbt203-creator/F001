"use client";

const features = [
  {
    id: 1,
    icon: "🫘",
    title: "เมล็ดกาแฟคัดพิเศษ",
    subtitle: "Premium Single Origin",
    desc: "คัดสรรเมล็ดกาแฟจากดอยสูงทางภาคเหนือ คั่วสดใหม่ทุกสัปดาห์ เพื่อรสชาติที่สมบูรณ์แบบ",
    color: "#C9A84C",
    bg: "rgba(201, 168, 76, 0.08)",
  },
  {
    id: 2,
    icon: "🏡",
    title: "บรรยากาศไทยโบราณ",
    subtitle: "Authentic Thai Ambiance",
    desc: "ตกแต่งในสไตล์บ้านไทยดั้งเดิม ผ่อนคลาย อบอุ่น เหมาะสำหรับนั่งทำงานหรือพักผ่อน",
    color: "#7C4A2A",
    bg: "rgba(124, 74, 42, 0.08)",
  },
  {
    id: 3,
    icon: "🌿",
    title: "ส่วนผสมธรรมชาติ",
    subtitle: "All-Natural Ingredients",
    desc: "ใช้วัตถุดิบธรรมชาติ 100% ไม่มีสารกันบูด นมสดแท้ น้ำตาลอ้อยจากไร่ไทย",
    color: "#4A9B8C",
    bg: "rgba(74, 155, 140, 0.08)",
  },
];

export default function Features() {
  return (
    <section
      style={{
        padding: "6rem 2rem",
        background: "linear-gradient(180deg, #2C1A0E 0%, #3D2010 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Section header */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <div
          style={{
            display: "inline-block",
            border: "1px solid rgba(201, 168, 76, 0.3)",
            borderRadius: "20px",
            padding: "0.3rem 1rem",
            marginBottom: "1rem",
            color: "#C9A84C",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            background: "rgba(201, 168, 76, 0.07)",
          }}
        >
          ✦ ทำไมต้องเลือกเรา ✦
        </div>

        <h2
          style={{
            fontFamily: "'Noto Serif Thai', serif",
            fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "#FDF6E3",
            marginBottom: "1rem",
          }}
        >
          จุดเด่นของร้านเรา
        </h2>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1rem" }}>
          <div style={{ width: "50px", height: "1px", background: "rgba(201,168,76,0.4)" }} />
          <span style={{ color: "#C9A84C", fontSize: "1.2rem" }}>✦</span>
          <div style={{ width: "50px", height: "1px", background: "rgba(201,168,76,0.4)" }} />
        </div>

        <p style={{ color: "#C9A84C", opacity: 0.7, fontSize: "1rem" }}>
          ประสบการณ์กาแฟที่คุณจะไม่ลืม
        </p>
      </div>

      {/* Features grid using .map() */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "2rem",
        }}
      >
        {features.map((feature) => (
          <div
            key={feature.id}
            style={{
              background: "rgba(253, 246, 227, 0.04)",
              border: "1px solid rgba(201, 168, 76, 0.15)",
              borderRadius: "20px",
              padding: "2.5rem 2rem",
              textAlign: "center",
              transition: "all 0.35s ease",
              position: "relative",
              overflow: "hidden",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(253, 246, 227, 0.08)";
              e.currentTarget.style.borderColor = "rgba(201, 168, 76, 0.35)";
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 20px 50px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(253, 246, 227, 0.04)";
              e.currentTarget.style.borderColor = "rgba(201, 168, 76, 0.15)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* Icon circle */}
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: feature.bg,
                border: `2px solid ${feature.color}33`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2rem",
                margin: "0 auto 1.5rem",
              }}
            >
              {feature.icon}
            </div>

            <h3
              style={{
                fontFamily: "'Noto Serif Thai', serif",
                fontWeight: 700,
                fontSize: "1.2rem",
                color: "#FDF6E3",
                marginBottom: "0.3rem",
              }}
            >
              {feature.title}
            </h3>

            <div
              style={{
                color: feature.color,
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                marginBottom: "1rem",
                opacity: 0.85,
              }}
            >
              {feature.subtitle}
            </div>

            <p
              style={{
                color: "#C9A84C",
                opacity: 0.65,
                fontSize: "0.9rem",
                lineHeight: 1.7,
              }}
            >
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}