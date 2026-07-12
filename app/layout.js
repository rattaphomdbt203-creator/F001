import "./globals.css";

export const metadata = {
  title: "จันทร์ฉาย คาเฟ่ | ร้านกาแฟบรรยากาศไทยโบราณ",
  description: "จันทร์ฉาย คาเฟ่ — กาแฟไทยแท้ บรรยากาศอบอุ่น ใจกลางเมือง เปิดทุกวัน 08:00 – 20:00 น.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;600;700;800&family=Noto+Serif+Thai:wght@400;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}