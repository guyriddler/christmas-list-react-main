import type { Metadata } from "next";
import { Inter, Mountains_of_Christmas } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const christmas = Mountains_of_Christmas({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "The Riddler Family Christmas List",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
