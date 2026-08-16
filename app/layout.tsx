import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-primary",
});

export const metadata: Metadata = {
  title: {
    default: "Aspire Competitive Academy",
    template: "%s | Aspire Competitive Academy",
  },
  description:
    "Learn Smarter and Prepare Better. Expert coaching for SSC, Banking, and Railway competitive exams in India.",
  keywords: [
    "SSC CGL coaching",
    "IBPS PO preparation",
    "Banking exams India",
    "Railway RRB NTPC",
    "Competitive exam coaching Delhi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={interTight.variable}>
      <body className="font-primary bg-neutral-background text-text-secondary min-h-screen">
        {children}
      </body>
    </html>
  );
}
