import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sakchham Maharjan — Full-Stack Developer & Systems/Network Engineer",
  description:
    "CSIT student specializing in Full-Stack Development, Network & System Administration, and Infrastructure Automation. Building cloud infrastructure, self-hosted services, and dynamic full-stack applications.",
  keywords: [
    "Sakchham Maharjan",
    "Full-Stack Developer",
    "Network Engineer",
    "System Administration",
    "Infrastructure Automation",
    "React",
    "Next.js",
    "Linux",
    "Docker",
  ],
  authors: [{ name: "Sakchham Maharjan" }],
  creator: "Sakchham Maharjan",
  openGraph: {
    title: "Sakchham Maharjan — Full-Stack Developer & Systems/Network Engineer",
    description:
      "CSIT student passionate about cloud infrastructure, self-hosted services, dynamic full-stack applications, and network automation.",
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
