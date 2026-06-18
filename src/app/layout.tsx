import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "هواشناس | پیش‌بینی آب و هوا",
  description:
    "پیش‌بینی دقیق آب و هوای شهرهای ایران و جهان به زبان فارسی. وضعیت فعلی، پیش‌بینی ساعتی و هفتگی.",
  keywords: [
    "آب و هوا",
    "پیش‌بینی هوا",
    "هواشناس",
    "weather",
    "آب و هوای ایران",
  ],
  authors: [{ name: "هواشناس" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        className={`${vazirmatn.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
