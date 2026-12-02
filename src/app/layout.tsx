import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { resume } from "@/data/resume";
import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/basePath";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anita042.github.io";

// Fonts are bundled from the `geist` package, so builds never depend on
// fetching Google Fonts. Tailwind reads --font-sans / --font-mono.
const fontVars = {
  "--font-sans": "var(--font-geist-sans)",
  "--font-mono": "var(--font-geist-mono)",
} as React.CSSProperties;

const ogImagePath = withBasePath("/og.png");

const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: resume.personal.name,
  alternateName: resume.personal.nameHindi,
  url: siteUrl,
  image: `${siteUrl}${withBasePath(resume.personal.avatar)}`,
  email: `mailto:${resume.contact.email}`,
  sameAs: Object.values(resume.contact.social)
    .map((social) => social.url)
    .filter((url) => url.startsWith("http")),
  jobTitle: "Head Teacher (Pradhan Shikshak)",
  worksFor: {
    "@type": "GovernmentOrganization",
    name: "Education Department, Government of Bihar",
    url: "https://state.bihar.gov.in/educationbihar/",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Babasaheb Bhimrao Ambedkar Bihar University",
    url: "https://brabu.ac.in/",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Muzaffarpur",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
  knowsLanguage: resume.languages,
  knowsAbout: [
    "Primary education",
    "Elementary education",
    "Child development",
    "Classroom management",
    "Hindi",
    "Social science",
  ],
}).replace(/</g, "\\u003c");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: resume.personal.name,
    template: `%s | ${resume.personal.name}`,
  },
  description: resume.personal.description,
  keywords: [
    "Anita Kumari",
    "Anita Kumari teacher",
    "Anita Kumari Muzaffarpur",
    "अनिता कुमारी",
    "primary school teacher Bihar",
    "Muzaffarpur teacher",
    "Kanti Muzaffarpur",
    "Head Teacher Muzaffarpur",
    "BPSC head teacher",
    "BETET qualified teacher",
    "D.El.Ed. Bihar",
  ],
  authors: [{ name: resume.personal.name, url: siteUrl }],
  creator: resume.personal.name,
  publisher: resume.personal.name,
  alternates: {
    canonical: siteUrl,
  },
  manifest: withBasePath("/manifest.json"),
  openGraph: {
    title: `${resume.personal.name}`,
    description: resume.personal.description,
    url: siteUrl,
    siteName: `${resume.personal.name}`,
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 630,
        alt: resume.personal.name,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${resume.personal.name}`,
    card: "summary_large_image",
    creator: "@anitakumari42",
    site: "@anitakumari42",
    images: [ogImagePath],
  },
};

export { personJsonLd };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: personJsonLd }}
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          GeistSans.variable,
          GeistMono.variable
        )}
        style={fontVars}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={2}
                gridGap={2}
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                }}
              />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">
              {children}
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
