import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Legend Danang — Căn Hộ Cao Cấp View Sông Hàn | Vị Trí Kim Cương",
  description:
    "Tổ hợp căn hộ – khách sạn 5 sao – TTTM tại lô A20 Võ Văn Kiệt, Đà Nẵng. 2 tòa tháp 29 tầng, view 270° sông Hàn, ngay chân cầu Rồng. Chủ đầu tư VIPICO, phát triển bởi ROX Signature.",
  keywords: [
    "The Legend Danang",
    "The Legend City Da Nang",
    "căn hộ Đà Nẵng",
    "căn hộ sông Hàn",
    "bất động sản Đà Nẵng",
    "VIPICO",
    "ROX Signature",
    "Võ Văn Kiệt Đà Nẵng",
  ],
  openGraph: {
    title: "The Legend Danang — Tài Sản Lõi Sông Hàn",
    description:
      "Tổ hợp căn hộ 5 sao ngay chân Cầu Rồng. View 270° sông Hàn, 800 căn hộ, bàn giao Q1/2028.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
