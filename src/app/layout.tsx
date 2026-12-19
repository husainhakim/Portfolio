import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { FilesystemProvider } from "@/context/FilesystemContext";
import { TourProvider } from "@/context/TourContext";
import { AutopilotProvider } from "@/context/AutopilotContext";
import { AchievementProvider } from "@/context/AchievementContext";
import { PortfolioViewProvider } from "@/context/PortfolioViewContext";
import { AppShell } from "@/components/AppShell";
import { PROFILE_DATA } from "@/data/profileData";
import { SITE_URL, SITE_CONFIG } from "@/lib/siteConfig";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#101114" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Husain Hakim | Computer Science Student & Cybersecurity Portfolio",
    template: "%s | Husain Hakim",
  },
  description:
    "Portfolio of Husain Hakim, Computer Science Student at ITM Skills University focused on cybersecurity, offensive security, and network telemetry.",
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: "Husain Hakim", url: "https://portfolio.husainhakim.workers.dev/" }],
  creator: "Husain Hakim",
  publisher: "Husain Hakim",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://portfolio.husainhakim.workers.dev/",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://portfolio.husainhakim.workers.dev/",
    title: "Husain Hakim | Computer Science Student & Cybersecurity Portfolio",
    description:
      "Portfolio of Husain Hakim, Computer Science Student at ITM Skills University focused on cybersecurity, offensive security, and network telemetry.",
    siteName: "Husain Hakim Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Husain Hakim | Computer Science Student & Cybersecurity Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Husain Hakim | Computer Science Student & Cybersecurity Portfolio",
    description:
      "Portfolio of Husain Hakim, Computer Science Student at ITM Skills University focused on cybersecurity, offensive security, and network telemetry.",
    creator: "@Husain533",
    images: ["/opengraph-image"],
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
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon" },
    ],
    apple: "/apple-icon",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://portfolio.husainhakim.workers.dev/#person",
    name: "Husain Hakim",
    jobTitle: "Computer Science Student",
    description: "Focused on cybersecurity, offensive security, and network telemetry.",
    url: "https://portfolio.husainhakim.workers.dev/",
    image: "https://portfolio.husainhakim.workers.dev/husain.jpg",
    email: "mailto:husain.m.hakim.533@gmail.com",
    sameAs: [
      "https://github.com/husainhakim",
      "https://www.linkedin.com/in/husainhakim/",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "ITM Skills University",
      url: "https://www.itmuniversity.org",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.region,
      addressCountry: SITE_CONFIG.location.country,
    },
    knowsAbout: [
      "Cybersecurity",
      "Offensive Security",
      "Defensive Security",
      "Network Telemetry",
      "Ethical Hacking",
      "Penetration Testing",
      "Network Protocol Dissection",
      "Linux Privilege Escalation",
      "Software Systems Security",
      "Reverse Engineering",
    ],
  };

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service`,
    name: "Husain Hakim | Cybersecurity & Vulnerability Research Consulting",
    description:
      "Offensive and defensive security research, penetration testing, network reconnaissance, and security audit services based in Mumbai, India.",
    url: SITE_URL,
    image: `${SITE_URL}/husain.jpg`,
    telephone: "+91-9999999999",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "19.0760",
      longitude: "72.8777",
    },
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
    founder: {
      "@type": "Person",
      name: PROFILE_DATA.name,
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${PROFILE_DATA.name} Portfolio`,
    description: SITE_CONFIG.description,
    author: {
      "@id": `${SITE_URL}/#person`,
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Oswald:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('workspace_theme');
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(function(registrations) {
                  for (var i = 0; i < registrations.length; i++) {
                    registrations[i].unregister();
                  }
                });
              }
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <PortfolioViewProvider>
            <AchievementProvider>
              <FilesystemProvider>
                <TourProvider>
                  <AutopilotProvider>
                    <AppShell>{children}</AppShell>
                  </AutopilotProvider>
                </TourProvider>
              </FilesystemProvider>
            </AchievementProvider>
          </PortfolioViewProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
