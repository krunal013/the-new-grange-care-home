import { SITE_URL } from "@/lib/site";
import CtaOther from '@/components/CtaOther'
import Activities from '@/components/facilities/Activities';
import FacilitiesPage from '@/components/facilities/FacilitiesPage'
import React from 'react'

export const metadata = {
  title: "Care Home Facilities, Activities & Dining in Worthing",

  description:
    "Personalised en-suite style bedrooms, cosy lounges, a reminiscence room, hair salon, secure garden, home-cooked meals and a lively activities programme at The New Grange care home in Worthing.",

  keywords: [
    "care home facilities Worthing",
    "care home activities Worthing",
    "dementia friendly care home",
    "reminiscence room",
    "secure care home garden",
    "care home menu",
    "care home hair salon",
    "care home West Sussex",
  ],

  openGraph: {
    title: "Facilities & Activities | The New Grange, Worthing",
    description:
      "Personalised bedrooms, a secure garden, home-cooked meals and days out on the TNG minibus at The New Grange, Worthing.",
    url: `${SITE_URL}/facilities`,
    type: "website",
    locale: "en_GB",
    siteName: "The New Grange Dementia Care Home",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The New Grange Dementia Care Home, Worthing" }],
  },

  alternates: {
    canonical: `${SITE_URL}/facilities`,
  },
};

function page() {
  return (
    <>
    <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Facilities",
          item: `${SITE_URL}/facilities`,
        },
      ],
    }),
  }}
/>
    <div className='mt-25 lg:mt-40'>
    <FacilitiesPage/>
    <Activities/>
    <CtaOther/>
    </div>
    </>
  )
}

export default page
