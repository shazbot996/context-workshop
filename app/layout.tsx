import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Progressive Context Workshop — Companion Console",
  description:
    "Unofficial hands-on workshop companion console teaching Progressive Context Architecture and plan-driven execution with Google Antigravity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f8f9fa] text-[#202124] antialiased">
        {children}
      </body>
    </html>
  );
}
