import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://fitnum.fit"),
  title: "FitNum | AI Health Technology",
  description:
    "FitNum is an AI-powered health platform helping people understand their body, improve habits, and build a healthier life through science, data, and personalized guidance.",
  openGraph: {
    title: "FitNum | Know Your Numbers. Own Your Health.",
    description:
      "Join the founding community shaping India's AI-powered preventive health platform.",
    url: "https://fitnum.fit",
    siteName: "FitNum",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FitNum | Know Your Numbers. Own Your Health.",
    description:
      "An AI-powered health platform for science, data, and compassionate coaching.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
