import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import MuiProvider from "@/components/providers/MuiProvider";
import StoreProvider from "@/components/providers/StoreProvider";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Analytics",
  description: "Real-time Analytics Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSans.variable}`}>
      <body>
        <StoreProvider>
          <MuiProvider>
            {children}
          </MuiProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
