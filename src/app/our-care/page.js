import { SITE_URL } from "@/lib/site";
import CtaOther from '@/components/CtaOther'
import CareApproach from '@/components/services/CareApproach';
import CareCards from '@/components/services/CareCards';
import CareServicesSection from '@/components/services/CareServicesSection'
import CareTeam from '@/components/services/CareTeam';
import Famileo from '@/components/services/Famileo';
import SafeEnvironment from '@/components/services/SafeEnvironment';
import ServiceCta from '@/components/services/ServiceCta';

import React from 'react'

export const metadata = {
  title: "Specialist Residential Dementia Care in Worthing",

  description:
    "24-hour residential dementia care in Worthing for adults aged 65+. Person-centred care plans, Alzheimer's and memory care, digital care records and a familiar team who know your loved one well.",

  keywords: [
    "residential dementia care Worthing",
    "specialist dementia care West Sussex",
    "Alzheimer's care home",
    "memory care Worthing",
    "person-centred dementia care",
    "24 hour care home Worthing",
    "elderly care West Sussex",
    "care for older people Worthing",
  ],

  openGraph: {
    title: "Our Care | Specialist Dementia Care at The New Grange, Worthing",
    description:
      "Person-centred, 24-hour residential dementia care in Worthing from a familiar team who know each resident well.",
    url: `${SITE_URL}/our-care`,
    type: "website",
    locale: "en_GB",
    siteName: "The New Grange Dementia Care Home",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The New Grange Dementia Care Home, Worthing" }],
  },

  alternates: {
    canonical: `${SITE_URL}/our-care`,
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
          name: "Our Care",
          item: `${SITE_URL}/our-care`,
        },
      ],
    }),
  }}
/>
   <div className='mt-25 lg:mt-40'>
   <ServiceCta/>
   <CareCards/>
   <CareServicesSection/>
   <CareApproach/>
   <SafeEnvironment/>
   <Famileo/>
   <CareTeam/>
   <CtaOther/>
   </div>
   </>
  )
}

export default page
