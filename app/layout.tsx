/* eslint-disable @next/next/no-page-custom-font -- this is the App Router root layout, so the font is site-wide */
import type { Metadata } from "next";
import type { Viewport } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { AppToaster } from "@/components/AppToaster";
import { TrackingScripts } from "@/components/TrackingScripts";
import { site, socialProfiles } from "@/content/site";
export const dynamic = "force-dynamic";
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Eduwrap Computer Training Institute | Zirakpur", template: "%s" },
  description: "Join Eduwrap, an ISO 9001:2015 certified computer institute in Zirakpur near Chandigarh. Learn from Google Certified faculty through practical training, live projects and career-focused courses.",
  keywords: ["computer courses in Zirakpur","computer institute near me","computer institute in Zirakpur", "computer center in Zirakpur", "computer classes near Chandigarh", "job-oriented course in Zirakpur", "computer course with job placement"],
  applicationName: "Eduwrap",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Computer Institute in Zirakpur | Job-Oriented Courses | Eduwrap",
    description: "Eduwrap is a computer institute in Zirakpur near Chandigarh. Join job-oriented computer courses with practical training, projects and placement support.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Computer Institute in Zirakpur | Job-Oriented Courses | Eduwrap",
    description: "Eduwrap is a computer institute in Zirakpur near Chandigarh. Join job-oriented computer courses with practical training, projects and placement support.",
  },
  icons: { icon: "/assets/images/favicon.webp" },
  verification: { google: "1TyQc9Sp3Ph3b_XdVnHbIILjXlnq6ZWgFOXDNFdM33Q" },
  other: { "msvalidate.01": "84188134D9B54A5612A0D18C1FE8AD10" },
};
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteUrl = site.url.replace(/\/+$/, "");
  const businessSchema = {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${siteUrl}/#organization`,
      name: site.name,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/assets/images/logo-dark.webp`,
      image: `${siteUrl}/assets/images/logo-dark.webp`,
      telephone: site.phone,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, SCO 4, Balaji Enclave, Patiala Road, Badal Colony, Utrathiya",
        addressLocality: "Zirakpur",
        addressRegion: "Punjab",
        postalCode: "140603",
        addressCountry: "IN",
      },
      hasMap: site.locationUrl,
      areaServed: ["Zirakpur", "Chandigarh", "Mohali", "Panchkula"],
      sameAs: socialProfiles.map(({ url }) => url),
    }, {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: site.name,
      url: `${siteUrl}/`,
      publisher: { "@id": `${siteUrl}/#organization` },
    }],
  };
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300..900&display=swap" /><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" /><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" /></head><body suppressHydrationWarning><noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TVZ27BX8" height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" /></noscript><noscript><img height="1" width="1" style={{ display: "none" }} src="https://www.facebook.com/tr?id=2614603269046093&ev=PageView&noscript=1" alt="" /></noscript><TrackingScripts /><AppToaster /><SiteChrome>{children}</SiteChrome><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c") }} /></body></html>;
}
