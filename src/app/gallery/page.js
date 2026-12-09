import { SITE_URL } from "@/lib/site";
import CtaOther from '@/components/CtaOther'
import Imgallary from '@/components/gallary/Imgallary'
import React from 'react'

export const metadata = {
  title: "Photo Gallery \u2013 Inside Our Worthing Care Home",

  description:
    "Take a look inside The New Grange dementia care home in Worthing: bedrooms, lounges, dining room, gardens, home-cooked food and everyday moments with residents.",

  keywords: [
    "care home photos Worthing",
    "inside The New Grange",
    "dementia care home rooms",
    "care home garden West Sussex",
    "care home bedrooms Worthing",
  ],

  openGraph: {
    title: "Gallery | Inside The New Grange Care Home, Worthing",
    description:
      "Take a look inside The New Grange and the moments we share with residents every day.",
    url: `${SITE_URL}/gallery`,
    type: "website",
    locale: "en_GB",
    siteName: "The New Grange Dementia Care Home",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The New Grange Dementia Care Home, Worthing" }],
  },

  alternates: {
    canonical: `${SITE_URL}/gallery`,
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
          name: "Gallery",
          item: `${SITE_URL}/gallery`,
        },
      ],
    }),
  }}
/>
    <div className='mt-30'>
        <Imgallary/>
        <CtaOther/>
    </div>
    </>
  )
}

export default page
