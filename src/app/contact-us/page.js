import { SITE_URL } from "@/lib/site";
import React from 'react'
import Form from "../../components/contact/form"
import LocationSection from '@/components/contact/LocationSection'
import NextSteps from '@/components/contact/NextSteps'

export const metadata = {
  title: "Contact Us & Arrange a Visit \u2013 Care Home Worthing",

  description:
    "Contact The New Grange dementia care home, 10-16 Homefield Road, Worthing BN11 2HZ. Arrange a visit, ask about room availability or talk through care for your loved one. Call 01903 213 693.",

  keywords: [
    "contact care home Worthing",
    "arrange a care home visit",
    "care home vacancies Worthing",
    "care home room availability West Sussex",
    "dementia care enquiry",
    "Homefield Road Worthing care home",
    "01903 213693",
  ],

  openGraph: {
    title: "Contact The New Grange | Arrange a Care Home Visit in Worthing",
    description:
      "Arrange a visit or talk to our team about dementia care at The New Grange in Worthing. Call 01903 213 693.",
    url: `${SITE_URL}/contact-us`,
    type: "website",
    locale: "en_GB",
    siteName: "The New Grange Dementia Care Home",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The New Grange Dementia Care Home, Worthing" }],
  },

  alternates: {
    canonical: `${SITE_URL}/contact-us`,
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
          name: "Contact Us",
          item: `${SITE_URL}/contact-us`,
        },
      ],
    }),
  }}
/>
        <Form/>
        <NextSteps/>
        <LocationSection/>
    </>
  )
}

export default page
