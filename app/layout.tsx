import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AdminFlow Dashboard",
  description: "Modern admin dashboard built with Next.js and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
