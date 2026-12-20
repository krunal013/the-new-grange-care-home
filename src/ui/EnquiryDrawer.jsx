"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Call02Icon, Cancel01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";
import EnquiryForm from "@/components/common/EnquiryForm";
import {
  BOOK_VISIT_URL,
  CHECK_AVAILABILITY_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

const FORMS = {
  [BOOK_VISIT_URL]: {
    formType: "book-visit",
    title: "Book a Visit",
    intro:
      "Come and look around, meet the team and ask us anything. Tell us when suits you and we will be in touch to arrange a time.",
    buttonLabel: "Request a Visit",
    sentTitle: "Thank you, we have your visit request",
    sentText:
      "Your visit is not booked just yet. A member of our team will contact you to agree a date and time.",
    fields: [
      { name: "preferredDate", label: "Preferred date (optional)", type: "date" },
      {
        name: "preferredTime",
        label: "Preferred time (optional)",
        options: ["Morning", "Afternoon", "Either"],
      },
      {
        name: "visitors",
        label: "How many people will be visiting? (optional)",
        options: ["1", "2", "3", "4 or more"],
      },
    ],
  },
  [CHECK_AVAILABILITY_URL]: {
    formType: "check-availability",
    title: "Check Availability",
    intro:
      "Availability changes daily. Share a few details and we will let you know what is available and talk through the next steps.",
    buttonLabel: "Check Availability",
    sentTitle: "Thank you, we have your enquiry",
    sentText:
      "A member of our team will contact you to talk through current availability.",
    fields: [
      {
        name: "careFor",
        label: "Who are you looking for care for?",
        required: true,
        options: [
          "My parent",
          "My husband, wife or partner",
          "Another relative",
          "A friend",
          "Myself",
          "Someone else",
        ],
      },
      {
        name: "timeframe",
        label: "When might care be needed?",
        required: true,
        options: [
          "As soon as possible",
          "Within the next month",
          "In one to three months",
          "Just planning ahead",
        ],
      },
    ],
  },
};

// Mounted once in the layout. Every link to BOOK_VISIT_URL or
// CHECK_AVAILABILITY_URL, on any page, opens its form here instead of leaving
// the page. Links with data-full-page (the main menu) go to the contact page.
// Without JavaScript (or in a new tab) the link still works and goes
// to the contact page.
export default function EnquiryDrawer() {
  const dialogRef = useRef(null);
  const pathname = usePathname();
  const [openUrl, setOpenUrl] = useState(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a[href]");
      const url = link?.getAttribute("href");
      if (!Object.hasOwn(FORMS, url) || "fullPage" in link.dataset) return;
      e.preventDefault(); // next/link skips its navigation when this is set
      setOpenUrl(url);
      setSent(false);
      dialogRef.current.showModal();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const close = () => dialogRef.current.close();
  const form = FORMS[openUrl];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-drawer-title"
      className="enquiry-drawer"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      {form && (
        <div className="flex min-h-full flex-col">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-purple-100 bg-white px-5 py-4 sm:px-8">
            <h2
              id="enquiry-drawer-title"
              className="text-2xl font-semibold text-[#2d1b4e]"
            >
              {form.title}
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-purple-50 text-purple-700 transition hover:bg-purple-100"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={20} />
            </button>
          </div>

          <div className="flex-1 px-5 py-6 sm:px-8">
            {sent ? (
              <div role="status" className="py-10 text-center">
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={56}
                  className="mx-auto text-purple-600"
                />
                <p className="mt-5 text-2xl font-semibold text-[#2d1b4e]">
                  {form.sentTitle}
                </p>
                <p className="mt-3 leading-relaxed text-gray-600">{form.sentText}</p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-8 cursor-pointer rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-700"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="mb-6 leading-relaxed text-gray-600">{form.intro}</p>
                <EnquiryForm
                  key={openUrl}
                  formType={form.formType}
                  fields={form.fields}
                  showLabels
                  successAlert={false}
                  buttonLabel={form.buttonLabel}
                  inputClass="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-purple-400"
                  buttonClass="w-full cursor-pointer rounded-full bg-purple-600 py-3.5 text-base font-semibold text-white transition hover:bg-purple-700 disabled:opacity-60"
                  onSuccess={() => setSent(true)}
                />
              </>
            )}
          </div>

          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-2 border-t border-purple-100 bg-purple-50 px-5 py-4 font-semibold text-purple-700"
          >
            <HugeiconsIcon icon={Call02Icon} size={18} />
            Prefer to talk? Call {PHONE_DISPLAY}
          </a>
        </div>
      )}
    </dialog>
  );
}
