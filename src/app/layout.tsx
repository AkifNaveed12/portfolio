import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description =
  "Software Engineering student at COMSATS building full-stack products and the AI systems inside them. HackData V2 runner-up, AI Engineering Fellow at Dev Weekends.";

const title = `${site.name} | AI & Full-stack Engineer`;

// Icons and the share image come from app/favicon.ico, icon.png, apple-icon.png and opengraph-image.jpg.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    site.name,
    "Akif Naveed",
    "AI Engineer",
    "Full-stack Developer",
    "Software Engineer Pakistan",
    "FastAPI",
    "Next.js",
    "React",
    "Machine Learning",
    "COMSATS Wah",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { title, description, url: "/", siteName: site.name, locale: "en_US", type: "profile", firstName: "Muhammad Akif", lastName: "Naveed" },
  twitter: { card: "summary_large_image", title, description },
  category: "technology",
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
