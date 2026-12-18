import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Acorn Shield Foundation School | Crèche, Nursery & Primary in Yaba, Lagos",
    template: "%s | Acorn Shield Foundation School",
  },
  description:
    "Where excellence meets purpose. Acorn Shield Foundation School provides safe, nurturing Crèche, Nursery, and Primary education blending Nigerian and Montessori curricula in Onike, Yaba, Lagos.",
  keywords: [
    "Acorn Shield Foundation School",
    "Nursery school in Yaba Lagos",
    "Primary school in Onike Lagos",
    "Crèche in Yaba",
    "Montessori school Lagos Mainland",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-slate-body font-sans">
        {children}
      </body>
    </html>
  );
}
