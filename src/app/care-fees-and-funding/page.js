import { SITE_URL, FUNDING_URL } from "@/lib/site";
import CtaOther from "@/components/CtaOther";
import FundingGuide from "@/components/funding/FundingGuide";

export const metadata = {
  title: "Care Fees and Funding – Private Funding & Benefits Guide",
  description:
    "A guide for families paying privately for care at The New Grange, Worthing: Attendance Allowance, Pension Credit, NHS funding, capital limits in England, property and what to do when savings approach £23,250.",
  keywords: [
    "care home fees Worthing",
    "paying for a care home West Sussex",
    "self-funding care home",
    "Attendance Allowance care home",
    "care home capital limit £23,250",
    "NHS Continuing Healthcare",
    "deferred payment agreement",
  ],
  openGraph: {
    title: "Care Fees and Funding | The New Grange, Worthing",
    description:
      "A helpful guide for relatives of residents who pay privately for care, with a downloadable leaflet and checklist.",
    url: `${SITE_URL}${FUNDING_URL}`,
    type: "website",
    locale: "en_GB",
    siteName: "The New Grange Dementia Care Home",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The New Grange Dementia Care Home, Worthing" }],
  },
  alternates: { canonical: `${SITE_URL}${FUNDING_URL}` },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}` },
              { "@type": "ListItem", position: 2, name: "Care Fees and Funding", item: `${SITE_URL}${FUNDING_URL}` },
            ],
          }),
        }}
      />
      <FundingGuide />
      <CtaOther />
    </>
  );
}
