// Single source of truth for the official website address.
// Change it here only: metadata, canonical links, sitemap, robots and schema all read from this.
export const SITE_URL = "https://www.thenewgrange-dementiacarehome.co.uk";
export const SITE_NAME = "The New Grange Dementia Care Home";

export const PHONE_DISPLAY = "01903 213 693";
export const PHONE_HREF = "tel:+441903213693";
// The company that runs the home (from the home's Terms & Conditions, December 2026).
export const COMPANY = {
  name: "The New Grange Care Home Limited",
  number: "06718378",
  office: "7 The Parade, Sudbury Heights Avenue, Greenford, Middlesex, UB6 0LZ",
};

export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100039789687114";

export const EMAIL = "admin@thenewgrange-dementiacarehome.co.uk";

// carehome.co.uk profile for The New Grange (10001070VERN / review id 8711).
export const CAREHOME_REVIEWS_URL =
  "https://www.carehome.co.uk/carehome.cfm/searchazref/10001070VERN#reviews";
export const CAREHOME_SUBMIT_URL = "https://www.carehome.co.uk/review-submit/8711";

// Checked on cqc.org.uk. Update rating and reportDate when CQC publishes a new report.
export const CQC = {
  rating: "Good",
  reportDate: "11 June 2021",
  url: "https://www.cqc.org.uk/location/1-131448689",
};

// The first two open their own form in the side drawer (src/ui/EnquiryDrawer.jsx).
// REFERRAL_URL opens the contact page with that reason already chosen.
export const BOOK_VISIT_URL = "/contact-us?reason=visit";
export const CHECK_AVAILABILITY_URL = "/contact-us?reason=availability";
// Funding guide page and the documents families can download.
export const FUNDING_URL = "/care-fees-and-funding";
export const FUNDING_GUIDE_PDF = "/assets/files/private-funding-and-benefits-guide.pdf";
export const BROCHURE_PDF = "/assets/files/The-New-Grange-brochure.pdf";
export const REFERRAL_URL = "/contact-us?reason=referral";

export const ENQUIRY_REASONS = [
  { key: "visit", label: "Book a visit" },
  { key: "availability", label: "Check availability" },
  { key: "conversation", label: "Have an informal conversation" },
  { key: "assessment", label: "Arrange an assessment" },
  { key: "funding", label: "Discuss funding or admission" },
  { key: "referral", label: "Make a referral (healthcare professionals)" },
  { key: "other", label: "Something else" },
];
