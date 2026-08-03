import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Krishna Maggidi | DevSecOps Engineer",
    template: "%s | Krishna Maggidi",
  },
  description:
    "DevSecOps Engineer specializing in cloud security, infrastructure automation, Kubernetes, and DevSecOps pipelines. Building secure cloud infrastructure and automated platforms.",
  keywords: [
    "DevSecOps",
    "Cloud Engineer",
    "Kubernetes",
    "Terraform",
    "AWS",
    "Azure",
    "GCP",
    "Cloud Security",
    "Infrastructure Automation",
    "CI/CD",
  ],
  authors: [{ name: "Krishna Maggidi" }],
  creator: "Krishna Maggidi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://krishna.dev",
    siteName: "Krishna Maggidi - DevSecOps Engineer",
    title: "Krishna Maggidi | DevSecOps Engineer",
    description:
      "Building secure cloud infrastructure and automated DevSecOps platforms",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Maggidi | DevSecOps Engineer",
    description:
      "Building secure cloud infrastructure and automated DevSecOps platforms",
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
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full w-full overflow-x-hidden flex flex-col antialiased`}
      >
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}