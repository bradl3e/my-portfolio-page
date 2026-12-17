import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Iosevka_Charon_Mono } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const iosevka = Iosevka_Charon_Mono({
  variable: "--font-iosevka-charon-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Brad – Portfolio",
    template: "%s – Brad",
  },
  description:
    "Portfolio von Brad, Student der Wirtschaftsinformatik an der Berner Fachhochschule.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="de" className={`${iosevka.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        {children}
      </body>
    </html>
  );
}
