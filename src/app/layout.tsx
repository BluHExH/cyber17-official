import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cyber 17 Official — Elite Cyber Security Collective",
    template: "%s · Cyber 17 Official",
  },
  description:
    "Cyber 17 Official is an elite collective of cyber security researchers, bug bounty hunters, red team operators, and tool builders. DEFEND. DISRUPT. DOMINATE.",
  keywords: [
    "Cyber 17",
    "Cyber Security",
    "Bug Bounty",
    "Red Team",
    "Security Tools",
    "AI Security",
    "Penetration Testing",
  ],
  authors: [{ name: "Cyber 17 Official" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Cyber 17 Official",
    title: "Cyber 17 Official — Elite Cyber Security Collective",
    description:
      "Elite cyber security collective focused on Bug Bounty, Red Team, tool development, and AI security research.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyber 17 Official",
    description: "DEFEND. DISRUPT. DOMINATE.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-text">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
