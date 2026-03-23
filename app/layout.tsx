import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Own ChatGPT",
  description: "A simple ChatGPT-style assignment project built with Next.js and OpenAI.",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
