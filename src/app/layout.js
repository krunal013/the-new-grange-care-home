import { SITE_URL } from "@/lib/site";
import { Livvic } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/section/navbar/navbar";
import Footer from "@/components/section/footer/footer";
import SmoothScroll from "@/ui/SmoothScroll";
import PageTransition from "@/ui/PageTransition";
import RevealProvider from "@/ui/RevealProvider"; // 👈 ADD THIS
import CookieBanner from "@/ui/CookieBanner";
import ScrollToTop from "@/ui/ScrollToTop";
import Script from "next/script";
import Preloader from "@/ui/Preloader";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from '@vercel/speed-insights/next';

const livvic = Livvic({
  subsets: ["latin"],
  weight: [
    "100","200","300","400","500","600","700","900"
  ],
  style: ["normal", "italic"],
  variable: "--font-livvic",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    `${SITE_URL}`
  ),

  title: {
    default:
      "Dementia Care Home in Worthing, West Sussex | The New Grange",
    template: "%s | The New Grange",
  },

  description:
    "The New Grange is a multi-award-winning residential dementia care home in Worthing, close to the seafront. A safe, warm and caring home for your loved one, with a long-serving team who treat residents like family.",

  keywords: [
    "dementia care home Worthing",
    "care home Worthing",
    "residential care home Worthing",
    "dementia care home West Sussex",
    "care homes in Worthing",
    "elderly care home Worthing",
    "specialist dementia care",
    "24 hour dementia care",
    "The New Grange Dementia Care Home",
  ],

  applicationName: "The New Grange Dementia Care Home",
  authors: [{ name: "The New Grange Dementia Care Home" }],
  creator: "The New Grange Dementia Care Home",
  publisher: "Haven Care Home Management",
  formatDetection: { telephone: true, email: true, address: true },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },

  manifest: "/site.webmanifest",

  openGraph: {
    title:
      "The New Grange | Dementia Care Home in Worthing, West Sussex",

    description:
      "Award-winning residential dementia care in Worthing, West Sussex, with a caring team, home-cooked meals and a secure garden.",

    url: `${SITE_URL}/`,
    siteName: "The New Grange Dementia Care Home",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The New Grange Dementia Care Home",
      },
    ],

    locale: "en_GB",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  twitter: {
    card: "summary_large_image",
    title: "The New Grange | Dementia Care Home in Worthing, West Sussex",
    description:
      "Award-winning residential dementia care in Worthing, West Sussex, with a caring team, home-cooked meals and a secure garden.",
    images: ["/og-image.jpg"],
  },

  alternates: {
    canonical: `${SITE_URL}/`,
  },

  category: "healthcare",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-GB"
      className={`${livvic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
         <Analytics />
        <Preloader />
  <Navbar />

  <main className="flex-1">
    <SmoothScroll>
      <RevealProvider>
        <PageTransition>
          <ScrollToTop />
          {children}
          <SpeedInsights />
        </PageTransition>
      </RevealProvider>
    </SmoothScroll>
  </main>

  <CookieBanner />
  <Footer />

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: "The New Grange Dementia Care Home",
          inLanguage: "en-GB",
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "The New Grange Dementia Care Home",
          url: `${SITE_URL}`,
          logo: `${SITE_URL}/android-chrome-512x512.png`,
        },
        {
          "@type": ["LocalBusiness", "MedicalBusiness"],
          parentOrganization: { "@id": `${SITE_URL}/#organization` },
          description:
            "Award-winning residential dementia care home in Worthing, West Sussex, offering 24-hour specialist dementia care.",
          "@id": `${SITE_URL}/#localbusiness`,
          name: "The New Grange Dementia Care Home",
          url: `${SITE_URL}`,
          telephone: "+44 1903 213693",
          image: `${SITE_URL}/og-image.jpg`,
          priceRange: "£££",
          address: {
            "@type": "PostalAddress",
            streetAddress: "10-16 Homefield Road",
            addressLocality: "Worthing",
            addressRegion: "West Sussex",
            postalCode: "BN11 2HZ",
            addressCountry: "GB",
          },
          openingHours: "Mo-Su 00:00-23:59",
          areaServed: [
            "Worthing",
            "West Sussex",
            "Goring-by-Sea",
            "Lancing",
            "Durrington",
            "Findon",
            "Shoreham-by-Sea",
            "Littlehampton",
          ],
        },
      ],
    }),
  }}
/>

  {/* ✅ Tawk.to Script */}
  {/* <Script
  id="tawk-to"
  strategy="afterInteractive"
>
  {`
    var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
    (function(){
      var s1=document.createElement("script"),
      s0=document.getElementsByTagName("script")[0];
      s1.async=true;
      s1.src='https://embed.tawk.to/69f730cb8523f61c32f246b9/1jnmpd7hv';
      s1.charset='UTF-8';
      s1.setAttribute('crossorigin','*');
      s0.parentNode.insertBefore(s1,s0);
    })();
  `}
</Script> */}
</body>
    </html>
  );
}