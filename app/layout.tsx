import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sales Plan - Project Management",
  description: "Web-based sales and project planning application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 font-sans">
        {children}
      </body>
    </html>
  );
}
