import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "Juba Abdenbi | Digital Product Builder & Full-Stack Developer",
  description: "Building digital products from idea to impact. Full-Stack Web Development, Digital Marketing, and Content Creation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-offwhite dark:bg-navy text-navy dark:text-offwhite transition-colors duration-300">{children}</body>
    </html>
  );
}