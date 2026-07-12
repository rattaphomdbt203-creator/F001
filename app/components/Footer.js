export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: "linear-gradient(180deg, #1A0E06 0%, #2C1A0E 100%)",
        color: "#FDF6E3",
        padding: "4rem 2rem 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top gold border */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, transparent, #C9A84C, #E8C96D, #C9A84C, transparent)",
        }}
      />

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Main footer content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
              <span style={{ fontSize: "2rem" }}>☕</span>
              <div>
                <div
                  style={{
                    fontFamily: "'Noto Serif Thai', serif",
                    fontWeight: 700,
                    fontSize: "1.3rem",
                    background: "linear-gradient(135deg, #E8C96D, #C9A84C)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  จันทร์ฉาย คาเฟ่
                </div>
                <div style={{ color: "#C9A84C", fontSize: "0.65rem", letterSpacing: "0.15em", opacity: 0.7 }}>
                  JANCHAI CAFÉ
                </div>
              </div>
            </div>
            <p style={{ color: "#C9A84C", opacity: 0.7, fontSize: "0.9rem", lineHeight: 1.8 }}>
              กาแฟคุณภาพพรีเมียม บรรยากาศไทยโบราณ <br />
              ที่นี่ทุกแก้วมีเรื่องราว
            </p>
          </div>

          {/* Hours column */}
          <div>
            <h3
              style={{
                color: "#E8C96D",
                fontWeight: 700,
                fontSize: "1rem",
                marginBottom: "1.25rem",
                letterSpacing: "0.05em",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              🕗 เวลาทำการ
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                { day: "จันทร์ – ศุกร์", time: "08:00 – 20:00 น." },
                { day: "เสาร์ – อาทิตย์", time: "07:00 – 21:00 น." },
                { day: "วันหยุดนักขัตฤกษ์", time: "09:00 – 19:00 น." },
              ].map((h) => (
                <div key={h.day} style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <span style={{ color: "#8B6E52", fontSize: "0.85rem" }}>{h.day}</span>
                  <span style={{ color: "#FDF6E3", fontSize: "0.85rem", fontWeight: 600 }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact column */}
          <div>
            <h3
              style={{
                color: "#E8C96D",
                fontWeight: 700,
                fontSize: "1rem",
                marginBottom: "1.25rem",
                letterSpacing: "0.05em",
              }}
            >
              📍 ติดต่อเรา
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <span style={{ fontSize: "1rem", flexShrink: 0 }}>📌</span>
                <span style={{ color: "#C9A84C", opacity: 0.8, fontSize: "0.85rem", lineHeight: 1.6 }}>
                  123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110
                </span>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <span style={{ fontSize: "1rem" }}>📞</span>
                <span style={{ color: "#C9A84C", opacity: 0.8, fontSize: "0.85rem" }}>085-847-7564</span>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <span style={{ fontSize: "1rem" }}>📧</span>
                <span style={{ color: "#C9A84C", opacity: 0.8, fontSize: "0.85rem" }}>hello@janchaicafe.th</span>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <span style={{ fontSize: "1rem" }}>📱</span>
                <span style={{ color: "#C9A84C", opacity: 0.8, fontSize: "0.85rem" }}>@janchaicafe</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div
          style={{
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)",
            marginBottom: "1.5rem",
          }}
        />

        {/* Copyright */}
        <div
          style={{
            textAlign: "center",
            color: "#8B6E52",
            fontSize: "0.8rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "0.5rem",
            flexWrap: "wrap",
          }}
        >
          <span>© 2567 จันทร์ฉาย คาเฟ่</span>
          <span style={{ color: "#C9A84C" }}>✦</span>
          <span>สงวนลิขสิทธิ์ทุกประการ</span>
          <span style={{ color: "#C9A84C" }}>✦</span>
          <span>Made with ☕ & ❤️</span>
        </div>
      </div>
    </footer>
  );
}