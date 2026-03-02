import type { Metadata } from "next";
import { Space_Grotesk, Noto_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "kalitodev | Carlos Vargas - Senior Flutter Developer",
  description:
    "Portfolio de Carlos Vargas (kalitodev) - Senior Flutter Developer & Mobile Technical Leader con +7 anos de experiencia en desarrollo mobile y fintech en Paraguay.",
  keywords: [
    "Flutter Developer",
    "Mobile Developer",
    "Paraguay",
    "kalitodev",
    "Carlos Vargas",
    "Senior Developer",
    "Fintech",
  ],
  authors: [{ name: "Carlos Vargas", url: "https://linkedin.com/in/kalitodev" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${notoSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
