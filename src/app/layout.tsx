import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, Fira_Code } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md Arif — Full Stack Engineer",
  description:
    "Full Stack Engineer with 3+ years of experience building production-grade web applications and cloud-native data platforms. React, Next.js, Vue.js, Node.js, TypeScript, Azure/AWS.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Azure",
    "AWS",
    "Portfolio",
  ],
  authors: [{ name: "Md Arif" }],
  openGraph: {
    title: "Md Arif — Full Stack Engineer",
    description:
      "Building cloud-native platforms & scalable web applications",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${bebasNeue.variable} ${dmSans.variable} ${firaCode.variable} antialiased`}
        suppressHydrationWarning
      >
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}
