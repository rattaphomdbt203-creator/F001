import MenuCard from "./MenuCard";

const menu = [
  { id: 1, name: "เอสเพรสโซ่", price: 55, tag: "Hot", desc: "เข้มข้น กลิ่นหอม ดื่มแล้วกระชุ่มกระชวย" },
  { id: 2, name: "ลาเต้", price: 65, tag: "Hot", desc: "นุ่มละมุน นมสดแท้ หอมกรุ่น" },
  { id: 3, name: "คาปูชิโน่", price: 65, tag: "Hot", desc: "ฟองนมหนานุ่ม สมดุลรสชาติ" },
  { id: 4, name: "ไอซ์ อเมริกาโน่", price: 60, tag: "Cold", desc: "สดชื่น ไม่ใส่นม สไตล์ดำบริสุทธิ์" },
  { id: 5, name: "มัทฉะลาเต้", price: 75, tag: "Cold", desc: "ชาเขียวญี่ปุ่นแท้ผสมนมสด" },
  { id: 6, name: "โกโก้", price: 60, tag: "Cold", desc: "หวานมัน เข้มข้น คลายร้อน" },
];

export default function Menu() {
  return (
    <section
      id="menu"
      style={{
        padding: "6rem 2rem",
        background: "linear-gradient(180deg, #F5E6C8 0%, #FDF6E3 100%)",
        position: "relative",
      }}
    >
      {/* Section header */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        {/* Top label */}
        <div
          style={{
            display: "inline-block",
            border: "1px solid rgba(201, 168, 76, 0.4)",
            borderRadius: "20px",
            padding: "0.3rem 1rem",
            marginBottom: "1rem",
            color: "#9B7A28",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            background: "rgba(201, 168, 76, 0.08)",
          }}
        >
          ✦ รายการเครื่องดื่ม ✦
        </div>

        <h2
          style={{
            fontFamily: "'Noto Serif Thai', serif",
            fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            color: "#2C1A0E",
            marginBottom: "1rem",
            lineHeight: 1.2,
          }}
        >
          เมนูของเรา
        </h2>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1rem" }}>
          <div style={{ width: "50px", height: "1px", background: "rgba(201,168,76,0.5)" }} />
          <span style={{ color: "#C9A84C", fontSize: "1.2rem" }}>☕</span>
          <div style={{ width: "50px", height: "1px", background: "rgba(201,168,76,0.5)" }} />
        </div>

        <p style={{ color: "#7C4A2A", fontSize: "1rem", opacity: 0.8 }}>
          เลือกดื่มตามอารมณ์ — ร้อนหรือเย็นก็อร่อยทุกแก้ว
        </p>
      </div>

      {/* Filter hint */}
      <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
        <span
          style={{
            padding: "0.35rem 1rem",
            borderRadius: "20px",
            fontSize: "0.85rem",
            background: "rgba(201, 168, 76, 0.15)",
            color: "#9B7A28",
            border: "1px solid rgba(201,168,76,0.3)",
            fontWeight: 600,
          }}
        >
          🔥 เมนูร้อน {menu.filter((m) => m.tag === "Hot").length} รายการ
        </span>
        <span
          style={{
            padding: "0.35rem 1rem",
            borderRadius: "20px",
            fontSize: "0.85rem",
            background: "rgba(74, 155, 140, 0.12)",
            color: "#2E7D72",
            border: "1px solid rgba(74,155,140,0.3)",
            fontWeight: 600,
          }}
        >
          ❄️ เมนูเย็น {menu.filter((m) => m.tag === "Cold").length} รายการ
        </span>
      </div>

      {/* Menu grid */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.75rem",
        }}
      >
        {menu.map((item) => (
          <MenuCard
            key={item.id}
            name={item.name}
            price={item.price}
            desc={item.desc}
            tag={item.tag}
          />
        ))}
      </div>
    </section>
  );
}