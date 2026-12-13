import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description =
  "Software Engineering student at COMSATS building full-stack products and the AI systems inside them. HackData V2 runner-up, AI Engineering Fellow at Dev Weekends.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | AI & Full-stack Engineer`,
  description,
  openGraph: { title: site.name, description, url: site.url, type: "website", images: ["/img/avatar.webp"] },
  twitter: { card: "summary", title: site.name, description },
};

export const viewport: Viewport = { themeColor: "#efece4" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Extensions (e.g. ones adding bis_skin_checked) edit the DOM before hydration; ignore those attribute diffs here.
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
