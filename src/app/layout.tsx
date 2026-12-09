
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shoaib-portfolio-beta.vercel.app"),

  title: "Shaik Shoaib Ahmed | AI Engineer & Python Developer",

  description:
    "Portfolio of Shaik Shoaib Ahmed, specializing in Generative AI, RAG, LLMs, Machine Learning, and Python development.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Shaik Shoaib Ahmed | AI Engineer",
    description:
      "Explore AI, machine learning, and Generative AI projects by Shaik Shoaib Ahmed.",
    url: "/",
    siteName: "Shaik Shoaib Ahmed Portfolio",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
