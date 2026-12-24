"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Call02Icon, Facebook01Icon, FavouriteIcon, InLoveIcon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";
import EnquiryForm from "../common/EnquiryForm";
import { ENQUIRY_REASONS, FACEBOOK_URL } from "@/lib/site";

const formStyles = {
  formType: "contact-page",
  showLabels: true,
  inputClass:
    "w-full bg-white border border-gray-200 rounded-2xl px-5 py-3.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all",
  buttonClass:
    "bg-[#833cfe] hover:bg-[#6f2fe0] text-white px-7 py-3.5 rounded-2xl font-medium text-sm transition-all duration-200 shadow-lg shadow-purple-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed",
};

// "Book a Visit", "Check Availability" and "Make a Referral" buttons link here
// with ?reason=..., so the form opens with that reason already selected.
function FormWithReason() {
  const reason = useSearchParams().get("reason");
  const initialReason = ENQUIRY_REASONS.some((r) => r.key === reason) ? reason : "";
  return <EnquiryForm key={initialReason} {...formStyles} initialReason={initialReason} />;
}

const ContactForm = () => {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden pt-20">

      {/* Background Image */}
      <Image
        src="/assets/IMG/EXT/Home2.webp"
        alt="Contact Background"
        fill
        priority
        className="object-cover z-0"
      />

      {/* White Overlay */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl pt-20 lg:pt-30 mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight mb-6">
            Let's Find <br /> the <span className="text-purple-500">Right Care</span>,
            <br />
            <span className="flex items-center gap-3">
              Together
              <HugeiconsIcon className="rotate-2" size={50} icon={InLoveIcon} />
            </span>
          </span>

          <p className="text-gray-600 text-base md:text-lg max-w-md mb-8">
            Choosing care for someone you love can feel overwhelming, and you do not have to work it out alone. Whether you want to arrange a visit, ask about bed availability (which changes daily) or simply talk things through, Emma, Jeron and Tracey are here to help.
          </p>

          <div className="hidden md:flex flex-col gap-4 mt-10">

            {/* CALL BUTTON */}
            <a
              href="tel:+441903213693"
              className="group flex items-center gap-4 bg-white border border-gray-200 hover:border-purple-400 px-6 py-4 rounded-full transition-all duration-200"
            >
              <div className="bg-purple-100 text-purple-600 p-3 rounded-full">
                <HugeiconsIcon icon={Call02Icon} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Call Us</p>
                <p className="text-base font-medium text-gray-900 group-hover:text-purple-600">
                  01903 213 693
                </p>
              </div>
            </a>

            {/* EMAIL BUTTON */}
            <a
              href="mailto:admin@thenewgrange-dementiacarehome.co.uk"
              className="group flex items-center gap-4 bg-white border border-gray-200 hover:border-purple-400 px-6 py-4 rounded-full transition-all duration-200"
            >
              <div className="bg-purple-100 text-purple-600 p-3 rounded-full">
                <HugeiconsIcon size={28} icon={FavouriteIcon} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email Us</p>
                <p className="text-base font-medium text-gray-900 group-hover:text-purple-600 break-all">
                  admin@thenewgrange-dementiacarehome.co.uk
                </p>
              </div>
            </a>

          </div>

          {/* FACEBOOK (all screen sizes) */}
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 flex items-center gap-4 bg-white border border-gray-200 hover:border-purple-400 px-6 py-4 rounded-full transition-all duration-200"
          >
            <div className="bg-purple-100 text-purple-600 p-3 rounded-full">
              <HugeiconsIcon icon={Facebook01Icon} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Follow us</p>
              <p className="text-base font-medium text-gray-900 group-hover:text-purple-600">
                Facebook
              </p>
            </div>
          </a>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border border-white/50">

          <Suspense fallback={<EnquiryForm {...formStyles} />}>
            <FormWithReason />
          </Suspense>
        </div>

      </div>
    </section>
  );
};

export default ContactForm;
