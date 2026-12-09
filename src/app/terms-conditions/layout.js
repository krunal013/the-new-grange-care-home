import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using The New Grange Dementia Care Home website, Worthing, West Sussex.",
  alternates: { canonical: `${SITE_URL}/terms-conditions` },
};

export default function TermsLayout({ children }) {
  return children;
}
