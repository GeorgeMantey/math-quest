import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "Math Learning Hub - Grade 7 Mathematics",
  description: "AI-powered learning platform for Grade 7 mathematics students in UAE. Interactive lessons, real-world examples, and personalized learning paths.",
  keywords: ["Math Learning", "Grade 7", "Mathematics", "UAE", "AI Education", "Interactive Learning"],
  authors: [{ name: "Math Learning Hub Team" }],
  openGraph: {
    title: "Math Learning Hub - Grade 7 Mathematics",
    description: "AI-powered learning platform for Grade 7 mathematics students in UAE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Math Learning Hub - Grade 7 Mathematics",
    description: "AI-powered learning platform for Grade 7 mathematics students in UAE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="antialiased bg-background text-foreground font-sans"
      >
        <LanguageProvider>
          {children}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
