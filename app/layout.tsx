import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Invitation",
  description: "A little envelope, a lovely surprise, and a bridal shower invitation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
