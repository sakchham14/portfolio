import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sakchham Maharjan — Systems, Network & Infrastructure Engineer",
  description:
    "Systems, Network, and Infrastructure Engineer focused on Linux administration, datacenter operations, monitoring, virtualization, and automation.",
  keywords: [
    "Sakchham Maharjan",
    "Infrastructure Engineer",
    "Network Engineer",
    "System Administration",
    "Infrastructure Automation",
    "Linux",
    "Docker",
  ],
  authors: [{ name: "Sakchham Maharjan" }],
  creator: "Sakchham Maharjan",
  openGraph: {
    title: "Sakchham Maharjan — Systems, Network & Infrastructure Engineer",
    description:
      "Linux systems, datacenter operations, infrastructure monitoring, virtualization, and automation.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#050505] text-neutral-100 antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
