import "./globals.css";
import Header from "@/components/layout/Header";
import MobileBottomNavigation from "@/components/layout/MobileBottomNavigation";
import Providers from "@/providers/Providers";

export const metadata = {
  title: {
    default: "DONÉA | زیبایی، به سبک تو",
    template: "%s | DONÉA",
  },
  description:
    "DONÉA، تجربه‌ای متفاوت از خدمات زیبایی و رزرو آنلاین سالن زیبایی.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Providers>
          <Header />
          {children}
          <MobileBottomNavigation />
        </Providers>
      </body>
    </html>
  );
}
