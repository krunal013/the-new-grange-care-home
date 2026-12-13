import { SITE_URL } from "@/lib/site";
import AboutHero from '@/components/about/heroab'
import ValuesSection from '@/components/about/values'
import Managers from '@/components/about/managers'
import React from 'react'
import CtaOther from '@/components/CtaOther'
import QuickEnquiry from '@/components/about/QuickEnquiry'
import WhatMakesUsDifferent from '@/components/about/WhatMakesUsDifferent'
import Testimonial from '@/components/about/Testimonial'

export const metadata = {
  title: "About Us \u2013 Our Dementia Care Team in Worthing",

  description:
    "Meet the caring, long-serving team at The New Grange in Worthing. Many of us have been here since 2010, supporting residents living with dementia like our own family.",

  keywords: [
    "about The New Grange",
    "dementia care team Worthing",
    "experienced care staff West Sussex",
    "residential dementia care Worthing",
    "person-centred dementia care",
    "Haven Care Home Management",
    "care home Worthing",
  ],

  openGraph: {
    title: "About The New Grange | Dementia Care Team in Worthing",
    description:
      "Meet the long-serving, family-like team behind The New Grange, an award-winning dementia care home in Worthing.",
    url: `${SITE_URL}/about-us`,
    type: "website",
    locale: "en_GB",
    siteName: "The New Grange Dementia Care Home",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The New Grange Dementia Care Home, Worthing" }],
  },

  alternates: {
    canonical: `${SITE_URL}/about-us`,
  },
};

const page = () => {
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
                name: "About Us",
                item: `${SITE_URL}/about-us`,
              },
            ],
          }),
        }}
      />
      <div className=''>
        <AboutHero />
        <QuickEnquiry />
        <WhatMakesUsDifferent />
        <Managers />
        <ValuesSection />
        <Testimonial />
        <CtaOther />
      </div>
    </>
  )
}

export default page
