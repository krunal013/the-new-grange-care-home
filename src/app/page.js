import { SITE_URL } from "@/lib/site";
import CareSection from "@/components/Home/CareSection";
import IntroductionSection from "@/components/Home/IntroductionSection";
import LifeSection from "@/components/Home/LifeSection";
import BrochureSection from "@/components/Home/BrochureSection";
import Reviewd from "@/components/Home/Reviewd";
import FAQPage from "@/components/Home/FAQPage";
import Herov2 from "@/components/Home/Herov2";
import CqcBanner from "@/components/Home/CqcBanner";
import CtaOther from "@/components/CtaOther";
import Managersection from "@/components/Home/Managersection";
import Testimonial from "@/components/about/Testimonial";
import LandingMap from "@/components/Home/LandingMap";

export const metadata = {
  title: { absolute: "Dementia Care Home in Worthing, West Sussex | The New Grange" },

  description:
    "Award-winning residential dementia care home in Worthing, West Sussex, near the seafront. 24-hour specialist dementia care, a long-serving team, home-cooked meals and a secure garden. Book a visit today.",

  keywords: [
    "dementia care home Worthing",
    "care home Worthing",
    "residential care home Worthing",
    "dementia care home West Sussex",
    "care homes in Worthing",
    "elderly care home Worthing",
    "24 hour dementia care",
    "specialist dementia care home",
    "Alzheimer's care Worthing",
    "care home near Worthing seafront",
    "care home BN11",
    "award winning care home West Sussex",
    "The New Grange Worthing",
  ],

  openGraph: {
    title: "The New Grange | Dementia Care Home in Worthing, West Sussex",
    description:
      "Award-winning residential dementia care in Worthing with a familiar, long-serving team, home-cooked meals and a secure garden.",
    url: `${SITE_URL}/`,
    type: "website",
    locale: "en_GB",
    siteName: "The New Grange Dementia Care Home",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The New Grange Dementia Care Home, Worthing" }],
  },

  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

export default function Home() {
  return (
  <>
  <section className="bg-[#fafaf7] overflow-hidden mx-auto">
      <Herov2/>
      <CqcBanner/>
      <IntroductionSection/>
      <Managersection/>
      <CareSection/>
      <LifeSection/>
      <BrochureSection/>
      <Reviewd/>
      <Testimonial/>
      <FAQPage/>
      <CtaOther/>
      <LandingMap/>
  </section>

  </>
  );
}
