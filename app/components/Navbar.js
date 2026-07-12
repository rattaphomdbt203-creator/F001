"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(44, 26, 14, 0.97)"
          : "rgba(44, 26, 14, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid rgba(201, 168, 76, 0.4)" : "none",
        padding: "0 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "70px",
        }}
      >
        {/* Logo */}
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "1.8rem" }}>☕</span>
          <div>
            <div
              style={{
                fontFamily: "'Noto Serif Thai', serif",
                fontWeight: 700,
                fontSize: "1.3rem",
                background: "linear-gradient(135deg, #E8C96D, #C9A84C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "0.05em",
                lineHeight: 1.1,
              }}
            >
              จันทร์ฉาย คาเฟ่
            </div>
            <div style={{ color: "#C9A84C", fontSize: "0.65rem", letterSpacing: "0.15em", opacity: 0.7 }}>
              JANCHAI CAFÉ
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <ul
          style={{
            display: "flex",
            gap: "2.5rem",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="nav-links"
        >
          {[
            { label: "หน้าแรก", href: "#" },
            { label: "เมนู", href: "#menu" },
            { label: "ติดต่อ", href: "#contact" },
          ].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  color: "#FDF6E3",
                  textDecoration: "none",
                  fontWeight: 600,
                  fontSize: "1rem",
                  letterSpacing: "0.05em",
                  transition: "color 0.2s",
                  position: "relative",
                  paddingBottom: "4px",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#E8C96D")}
                onMouseLeave={(e) => (e.target.style.color = "#FDF6E3")}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="#menu"
          style={{
            background: "linear-gradient(135deg, #C9A84C, #9B7A28)",
            color: "#FDF6E3",
            padding: "0.5rem 1.4rem",
            borderRadius: "30px",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "0.9rem",
            transition: "all 0.3s ease",
            border: "1px solid rgba(201, 168, 76, 0.5)",
            boxShadow: "0 2px 10px rgba(201, 168, 76, 0.25)",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 20px rgba(201, 168, 76, 0.45)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 2px 10px rgba(201, 168, 76, 0.25)";
          }}
        >
          สั่งเลย
        </a>
      </div>
    </nav>
  );
}