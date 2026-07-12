// page.js — มีแค่ import + เรียง component เท่านั้น ✓
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Features from "./components/Features";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <main>
      <Navbar />   {/* โลโก้ + 3 ลิงก์ */}
      <Hero />     {/* ชื่อร้านตัวใหญ่ + CTA */}
      
      <Menu />     {/* 6 เมนู ด้วย .map() */}
      <Features /> {/* 3 การ์ด ด้วย .map() */}
      <Footer />   {/* ที่อยู่ เวลา ติดต่อ */}
    </main>
  );
}