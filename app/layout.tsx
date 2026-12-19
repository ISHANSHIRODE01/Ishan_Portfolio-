import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { socialMedia } from "@/data";
import { ThemeProvider } from "./provider";
import "./globals.css";

const inter = Inter({subsets: ["latin"], display: "swap"});
const title = "Ishan Shirode | AI/ML Engineer & Python Developer";
const description = "Engineering projects and experience in hybrid search, model monitoring, voice agents and Python APIs.";
const url = "https://ishan-portfolio-two-psi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title, description,
  authors: [{name: "Ishan Shirode"}],
  openGraph: {title, description, type: "website", images: ["/profile.png"]},
  twitter: {card: "summary", title, description, images: ["/profile.png"]},
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Ishan Shirode",
          jobTitle: "AI/ML Engineer",
          url, sameAs: socialMedia.map(s => s.link),
          knowsAbout: ["Python", "FastAPI", "Machine Learning", "RAG", "AI Voice Agents"],
        })}} />
        <a href="#main" className="skip">Skip to content</a>
        <ThemeProvider attribute="class" storageKey="ishan-appearance" defaultTheme="dark" enableSystem={false}>
          <div className="opening" aria-hidden="true"><span>IS<b>.</b></span><i /></div>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
