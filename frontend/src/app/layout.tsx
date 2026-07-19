import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "LinkedIn Clone",
    template: "%s | LinkedIn Clone",
  },
  description: "A production-ready LinkedIn clone frontend built with Next.js, Tailwind, and shadcn UI patterns.",
  openGraph: {
    title: "LinkedIn Clone",
    description: "Modern professional network frontend prepared for Spring Boot integration.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LinkedIn Clone",
    description: "Modern professional network frontend prepared for Spring Boot integration.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
