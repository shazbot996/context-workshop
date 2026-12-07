import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "context-workshop — Google Cloud Companion Console",
  description: "Google Cloud companion console built with Next.js and CR2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
