import type { Metadata, Viewport } from "next";
import { Archivo, Noto_Sans_KR } from "next/font/google";
import Header from "@/components/Header";
import { Footer, KakaoFloat } from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const kr = Noto_Sans_KR({
  variable: "--font-kr",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  preload: false,
});

const latin = Archivo({
  variable: "--font-latin",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.brand} | 홈페이지 제작 · 모바일 청첩장`,
    template: `%s | ${site.brand}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.brand} | 홈페이지 제작 · 모바일 청첩장`,
    description: site.description,
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f4ef",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${kr.variable} ${latin.variable}`}>
      <body>
        <a href="#main" className="sr-only">본문 바로가기</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <KakaoFloat />
      </body>
    </html>
  );
}
