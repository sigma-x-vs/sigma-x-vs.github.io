import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { MotionPreference } from "@/components/MotionPreference";
import { profile } from "@/data/profile";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const title = `${profile.name}, ${profile.role}`;
const description =
  "AI agents that carry out real purchasing, invoice and vendor work in SAP and Oracle NetSuite, with human approval. Projects, measured results and experience.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { type: "website", url: "/", title, description, siteName: profile.name },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#09090b", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <noscript>
          {/* Everything that waits for an animation is shown at once. */}
          <style>{`[style*="opacity:0"],.await{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionPreference>{children}</MotionPreference>
      </body>
    </html>
  );
}
