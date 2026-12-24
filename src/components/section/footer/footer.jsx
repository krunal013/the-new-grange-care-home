"use client";

import React from "react";
import Link from "next/link";
import { BOOK_VISIT_URL, CHECK_AVAILABILITY_URL, COMPANY, CQC, EMAIL, FACEBOOK_URL, FUNDING_URL, PHONE_DISPLAY, PHONE_HREF, REFERRAL_URL } from "@/lib/site";
import Image from "next/image";
import HavenCare from "@/../public/assets/images/Brand/HavenCare.jpg";
import {
  Call02Icon,
  Facebook01Icon,
  LocationFavourite01Icon,
  MailLove01Icon,
} from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";
import AutoMnaRating from "../../../../public/assets/images/Brand/Autumna.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-purple-700 to-purple-900 text-white mt-10 m-3 py-12 rounded-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-2">
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          {/* LEFT - BIG SECTION */}
          <div className="md:col-span-5">
            <Image
              alt="Haven Care Logo"
              src={HavenCare} sizes="288px"
              className="w-64 md:w-72 rounded-lg"
            />

            <div>
              <Image
                alt="Autumna Rating"
                src={AutoMnaRating} sizes="400px"
                className="w-[80%] shadow-inner mt-4"
              />
            </div>

            <p className="mt-6 text-lg md:text-xl text-purple-100 leading-relaxed max-w-md">
  Excellence in dementia care, close to Worthing seafront. A safe, happy home where your loved one is cared for like family, and you can rest easy knowing they are in good hands.
</p>

            <div className="mt-8 flex flex-wrap gap-2 md:gap-4">
              <Link
                href={BOOK_VISIT_URL}
                className="bg-white text-purple-900 px-6 py-3 rounded-full font-semibold text-xs md:text-base hover:opacity-90 transition"
              >
                Book a Visit
              </Link>

              <Link
                href={CHECK_AVAILABILITY_URL}
                className="border border-white px-6 py-3 rounded-full text-xs md:text-base hover:bg-white hover:text-purple-900 transition"
              >
                Check Availability
              </Link>

              <Link
                href={REFERRAL_URL}
                className="border border-white px-6 py-3 rounded-full text-xs md:text-base hover:bg-white hover:text-purple-900 transition"
              >
                Make a Referral
              </Link>
            </div>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm md:text-base text-white transition hover:bg-white hover:text-purple-900"
            >
              <HugeiconsIcon icon={Facebook01Icon} size={20} />
              Follow us on Facebook
            </a>
          </div>

          {/* MOBILE 2 COLUMN LINKS */}
          <div className="grid grid-cols-2 gap-8 md:contents">
            {/* QUICK LINKS */}
            <div className="md:col-span-2">
              <h4 className="text-base uppercase text-purple-200 mb-6 tracking-wider">
                Quick Links
              </h4>

              <ul className="space-y-3 text-sm md:text-base text-purple-100">
  <li>
    <Link href="/">Home</Link>
  </li>
  <li>
    <Link href="/about-us">About Us</Link>
  </li>
  <li>
    <Link href="/our-care">Care Services</Link>
  </li>
  <li>
    <Link href="/gallery">Gallery</Link>
  </li>
  <li>
    <Link href="/contact-us">Contact</Link>
  </li>
  <li>
    <Link href="/our-care-homes">Other Care Homes</Link>
  </li>
</ul>
            </div>

            {/* INFORMATION */}
            <div className="md:col-span-2">
              <h4 className="text-base uppercase text-purple-200 mb-6 tracking-wider">
                Information
              </h4>

              <ul className="space-y-3 text-sm md:text-base text-purple-100">
  <li>
    <Link href="/our-care">Dementia Care</Link>
  </li>
  <li>
    <Link href="/our-care">Residential Living</Link>
  </li>
  <li>
    <Link href="/facilities">Life at The New Grange</Link>
  </li>
  <li>
    <Link href="/contact-us">Family Support</Link>
  </li>
  <li>
    <Link href={FUNDING_URL}>Care Fees and Funding</Link>
  </li>
</ul>
            </div>
          </div>

          {/* CONTACT */}
          <div className="md:col-span-3">
            <h4 className="text-base uppercase text-purple-200 mb-6 tracking-wider">
              Contact
            </h4>

            <div className="space-y-6 text-purple-100">
              {/* LOCATION */}
              <div className="flex gap-4 items-start">
                <div className="flex items-center justify-center mt-1 shrink-0">
                  <HugeiconsIcon icon={LocationFavourite01Icon} />
                </div>

                <div>
                  <p className="text-sm text-purple-300">Location</p>

                  <p className="text-base md:text-lg text-white leading-snug">
                    10–16 Homefield Road, Worthing, West Sussex BN11 2HZ
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10"></div>

              {/* EMAIL */}
              <div className="flex gap-4 items-start">
                <div className="flex items-center justify-center mt-1 shrink-0">
                  <HugeiconsIcon icon={MailLove01Icon} />
                </div>

                <div>
                  <p className="text-sm text-purple-300">Email</p>

                  <p className="text-sm md:text-lg text-white break-words">
                    <a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a>
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10"></div>

              {/* PHONE */}
              <div className="flex gap-4 items-start">
                <div className="flex items-center justify-center mt-1 shrink-0">
                  <HugeiconsIcon icon={Call02Icon} />
                </div>

                <div>
                  <p className="text-sm text-purple-300">Phone</p>

                  <p className="text-base md:text-lg text-white font-semibold">
                    <a href={PHONE_HREF} className="hover:underline">{PHONE_DISPLAY}</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-purple-200 text-sm">
          <div className="text-center md:text-left space-y-1">
            <p>
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {COMPANY.name}. All rights reserved. Part of Haven Care Home Management Group.
            </p>
            <p className="text-xs text-purple-300">
              Registered in England and Wales. Company number: {COMPANY.number}. Registered office: {COMPANY.office}.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-3 md:mt-0 md:ml-6 shrink-0">
            <Link href="/terms-conditions">Terms & Conditions</Link>
            <a href={CQC.url} target="_blank" rel="noopener noreferrer">CQC profile and inspection report</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
