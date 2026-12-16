import "./globals.css";
export const metadata = {
  title: {
    default: "DONÉA | زیبایی، به سبک تو",
    template: "%s | DONÉA",
  },
  description:
    "DONÉA، تجربه‌ای متفاوت از خدمات زیبایی و رزرو آنلاین سالن زیبایی.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
