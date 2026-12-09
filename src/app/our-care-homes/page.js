import { SITE_URL } from "@/lib/site";
import CtaOther from '@/components/CtaOther'
import CareHomeList from '@/components/othercarehomes/CareHomeList'
import React from 'react'

export const metadata = {
  title: "Our Care Homes \u2013 Haven Care Home Management",

  description:
    "The New Grange is part of Haven Care Home Management, a long-established, privately run group of dementia care homes across the South of England.",

  keywords: [
    "Haven Care Home Management",
    "Haven care homes",
    "dementia care homes South of England",
    "Hatfield Haven",
    "Hatley Court Haven",
    "Langley Haven",
    "Beech House care home",
    "The New Grange Worthing",
  ],

  openGraph: {
    title: "Our Care Homes | Haven Care Home Management",
    description:
      "Privately run dementia care homes across the South of England, including The New Grange in Worthing.",
    url: `${SITE_URL}/our-care-homes`,
    type: "website",
    locale: "en_GB",
    siteName: "The New Grange Dementia Care Home",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The New Grange Dementia Care Home, Worthing" }],
  },

  alternates: {
    canonical: `${SITE_URL}/our-care-homes`,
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
          name: "Our Care Homes",
          item: `${SITE_URL}/our-care-homes`,
        },
      ],
    }),
  }}
/>
    <CareHomeList/>
    <CtaOther/>
    </>
  )
}

export default page
