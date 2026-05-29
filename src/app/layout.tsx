import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Synaptica",
  description: "Emotional Drift Observatory for public tech discourse",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-950">{children}</body>
    </html>
  );
}
