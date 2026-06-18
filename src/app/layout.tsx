import type { Metadata } from "next";
import { Inter, Fira_Code, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ratnesh | Aspiring Software Developer — Portfolio",
  description: "Premium portfolio of Ratnesh — B.Tech Engineering Student at Bhilai Institute of Technology, Raipur. Skilled in Web Development, Problem Solving, and building real-world applications.",
  keywords: ["Ratnesh", "Portfolio", "Software Developer", "Web Developer", "BIT Raipur", "Frontend Developer", "JavaScript", "Python", "Java"],
  authors: [{ name: "Ratnesh" }],
  icons: {
    icon: "/avatar.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${poppins.variable} ${firaCode.variable} antialiased bg-background text-foreground`}
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
      >
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
