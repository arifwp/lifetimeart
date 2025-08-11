import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Lifetimeart",
  description: "Lifetimeart Landing Page",
  openGraph: {
    title: "Lifetimeart",
    description: "Lifetimeart Landing Page",
    images: `${process.env.NEXT_PUBLIC_FE_URL}/images/logo.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>{children}</body>
    </html>
  );
}
