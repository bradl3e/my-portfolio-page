import type { ReactNode } from "react";
import { Iosevka_Charon_Mono } from "next/font/google";
import "./globals.css";

const iosevka = Iosevka_Charon_Mono({
  variable: '--font-iosevka-charon-mono',
  subsets: ['latin'],
  weight: [ '400', '500' ],
  style: [ 'normal' ]
});

export default function RootLayout({ children }: Readonly<{ children: ReactNode}>) {
  return (
    <html lang='de' className={`${iosevka.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
