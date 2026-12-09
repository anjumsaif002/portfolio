import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Elegant serif for headings (the "executive" feel)
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  // The live address. Link previews (LinkedIn, WhatsApp) use it to find the photo.
  metadataBase: new URL("https://anjumkalwar.vercel.app"),
  title: "Anjum Kalwar — Software Engineer | Backend & Systems Architecture",
  description:
    "Anjum Kalwar is a Software Engineer building secure, scalable Java backends, microservices and AI-powered RAG systems for enterprise SaaS platforms.",
  keywords: [
    "Anjum Kalwar",
    "Software Engineer",
    "Java Backend",
    "Microservices",
    "System Design",
    "REST API",
    "RAG",
    "Portfolio",
  ],
  authors: [{ name: "Anjum Kalwar" }],
  openGraph: {
    title: "Anjum Kalwar — Software Engineer",
    description:
      "Secure, scalable backend systems, microservices and AI-powered RAG architectures.",
    images: ["/profile.webp"],
    type: "website",
  },
};

// Runs before the page is painted, so the saved choices never "flash".
// Theme (light/dark): saved choice → the device's setting → dark.
// Palette (style): saved choice → "editorial".
const themeScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}d.setAttribute("data-theme",t);var p=localStorage.getItem("palette");if(p==="emerald"||p==="editorial")d.setAttribute("data-palette",p)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-palette="editorial"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add
          attributes to <body> before React loads; ignore those harmless changes. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
