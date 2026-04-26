import type { Metadata } from "next";
import "./globals.css";
import FloatingBasketClient from '@/components/basket/FloatingBasketClient'

export const metadata: Metadata = {
  title: "دلال | قارن أسعار السوق السعودي",
  description: "دلال — خبير السوق الذي يجد لك الأفضل. قارن أسعار المنتجات عبر أكبر منصات التسوق في السعودية واحصل على أفضل سعر.",
  keywords: "مقارنة أسعار, تسوق السعودية, أمازون, نون, جرير, إكسترا, افضل سعر",
  openGraph: {
    title: "دلال | قارن أسعار السوق السعودي",
    description: "ابحث مرة واحدة — دلال يقارن جميع المنصات السعودية ويجد لك الأفضل.",
    locale: "ar_SA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <FloatingBasketClient />
      </body>
    </html>
  );
}
