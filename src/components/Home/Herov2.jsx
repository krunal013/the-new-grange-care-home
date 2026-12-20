"use client";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Flower from "@/../public/assets/images/Home/flowerprop.png";
import Link from "next/link";
import QuickEnquirySheet from "@/ui/QuickEnquirySheet";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon, Location01Icon, Call02Icon, Mail01Icon } from "@hugeicons/core-free-icons/index";
import EnquiryForm from "../common/EnquiryForm";
import { BOOK_VISIT_URL, CHECK_AVAILABILITY_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const FADE_UP_STYLE = `
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
.fade-up {
  opacity: 0;
  animation: fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
`;

const CONTACT_ITEMS = [
  {
    icon: Location01Icon,
    label: "10–16 Homefield Road, Worthing, West Sussex BN11 2HZ",
    href: "https://www.google.com/maps/search/?api=1&query=10-16%20Homefield%20Road%2C%20Worthing%2C%20West%20Sussex%20BN11%202HZ",
    size:"sm",
    font:"medium"

  },
  {
    icon: Call02Icon,
    label: "01903 213 693",
    href: "tel:+441903213693",
    size:"md",
    font:"bold"
  },
  {
    icon: Mail01Icon,
    label: "admin@thenewgrange-dementiacarehome.co.uk",
    href: "mailto:admin@thenewgrange-dementiacarehome.co.uk",
    size:"medium"
  },
];

function Herov2() {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [mounted, setMounted]               = useState(false);
  const modalVideoRef                        = useRef(null);
  const [isOpen, setIsOpen]                 = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Play the background video only while it is on screen, so it does not use
  // data, battery or processing power while visitors read the rest of the page.
  const heroVideoRef = useRef(null);
  useEffect(() => {
    const video = heroVideoRef.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !showVideoModal) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [showVideoModal]);

  function handlePlayClick(e) {
    e.preventDefault();
    e.stopPropagation();
    setShowVideoModal(true);
  }

  useEffect(() => {
    if (showVideoModal) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width    = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width    = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width    = "";
    };
  }, [showVideoModal]);

  function closeModal() {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
      modalVideoRef.current.currentTime = 0;
    }
    setShowVideoModal(false);
  }

const videoModal = showVideoModal ? (
  <div
    className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 p-4"
    onClick={closeModal}
  >
    <div
      className="relative w-full max-w-5xl"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={closeModal}
        aria-label="Close video"
        className="absolute -top-12 right-0 z-10 text-3xl text-white cursor-pointer"
      >
        ✕
      </button>

      <video
        ref={modalVideoRef}
        className="w-full max-h-[80vh] rounded-2xl object-contain"
        controls
        autoPlay
        playsInline
        preload="metadata"
      >
        <source
          src="/assets/video/NewGrange.mp4"
          type="video/mp4"
        />
        Your browser does not support the video.
      </video>
    </div>
  </div>
) : null;

  return (
    <>
      <style>{FADE_UP_STYLE}</style>
      {mounted && showVideoModal && createPortal(videoModal, document.body)}

      <section className="w-full py-10 px-4 md:px-10 pt-25 lg:px-20 lg:pt-40">

        {/* ── 3-column headline row ── */}
        <div className="max-w-full flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-6">

          {/* Col 1 — Headline + main actions */}
          <div className="lg:shrink-0">
          <h1
            className="fade-up text-4xl md:text-5xl lg:text-6xl font-semibold text-[#2f2f2f] leading-tight shrink-0"
            style={{ animationDelay: "0.15s" }}
          >
           A Safe, Loving Home <br />
            for the One <span className="text-purple-600">You Love</span>
          </h1>
          <div
            className="fade-up mt-6 flex flex-wrap gap-3"
            style={{ animationDelay: "0.2s" }}
          >
            <Link href={BOOK_VISIT_URL} className="rounded-full bg-purple-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-purple-700">
              Book a Visit
            </Link>
            <Link href={CHECK_AVAILABILITY_URL} className="rounded-full border border-purple-600 px-6 py-3 font-semibold text-purple-700 transition hover:bg-purple-50">
              Check Availability
            </Link>
            {/* <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 font-semibold text-[#2f2f2f] transition hover:border-purple-600 hover:text-purple-700">
              <HugeiconsIcon icon={Call02Icon} size={18} /> {PHONE_DISPLAY}
            </a> */}
          </div>
          </div>
          <p className="sr-only">
            Welcome to The New Grange, a multi-award-winning residential dementia care home in Worthing, West Sussex,
            close to the seafront. Excellence in dementia care, delivered with warmth, patience and dignity by a team who treat residents like family.
          </p>

          {/* Col 2 — Contact details stacked vertically */}
          <div
            className="fade-up hidden lg:flex flex-col gap-3 px-8 border-l border-r border-gray-200"
            style={{ animationDelay: "0.22s" }}
          >
            {CONTACT_ITEMS.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className={`flex items-center gap-2.5 text-${item.size} text-[#4a4a4a] hover:text-purple-600 transition-colors group`}
              >
                <span className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors">
                  <HugeiconsIcon icon={item.icon} size={14} className="text-purple-800" />
                </span>
                <span className={`font-${item.font}`}>{item.label}</span>
              </a>
            ))}
          </div>

          {/* Col 3 — Purple card */}
          <div
            className="fade-up hidden lg:flex items-center shrink-0"
            style={{ animationDelay: "0.30s" }}
          >
            <div className="bg-linear-to-b from-purple-300 to-purple-600 text-white rounded-xl px-5 py-6 w-60 shadow-lg">
              <div className="text-base font-semibold uppercase tracking-wide opacity-80 mb-2">
                Haven Care Management
              </div>
              <div className="w-full h-[1px] bg-white/30 mb-2" />
              <div className="text-sm font-medium flex items-center justify-between group cursor-pointer">
                <Link href="/our-care-homes">Explore our homes</Link>
                <span className="ml-1 group-hover:translate-x-1 transition">→</span>
              </div>
            </div>
          </div>
        </div>

        {/* Flower decor */}
        <div className="absolute top-50 md:top-38 right-2 md:right-10 pointer-events-none opacity-40 z-0 scale-110">
          <Image src={Flower} alt="Decorative floral element" className="w-25 md:w-32" sizes="128px" />
        </div>

        {/* ── Video + Form ── */}
        <div
          className="fade-up flex flex-col lg:flex-row lg:items-stretch gap-0 rounded-2xl overflow-hidden shadow-md border border-gray-100"
          style={{ animationDelay: "0.35s" }}
        >
          {/* Video */}
          <div className="relative lg:flex-1">
            <video
              className="w-full h-80 sm:h-96 lg:h-full object-cover"
              ref={heroVideoRef}
              muted loop playsInline preload="none"
              poster="/assets/IMG/EXT/Home.webp"
            >
              <source src="/assets/video/NewGrange.mp4"  type="video/mp4" />
              Your browser does not support the video.
            </video>
            <div className="absolute inset-0 bg-black/20 pointer-events-none" />
            <button
              onClick={handlePlayClick}
              aria-label="Play promo video"
              className="absolute inset-0 flex items-center justify-center group z-10"
              style={{ touchAction: "manipulation", cursor: "pointer" }}
            >
              <span className="flex items-center justify-center font-semibold w-fit py-1 px-3 gap-1 active:scale-90 rounded-full text-white text-xl bg-white/30 border-2 border-white/30 backdrop-blur-lg transition-all duration-200 group-hover:scale-110 pointer-events-none">
                <HugeiconsIcon icon={PlayIcon} /> Virtual Tour
              </span>
            </button>
          </div>

          {/* Form */}
          <div className="hidden lg:flex w-[420px] rounded-2xl shrink-0 bg-white p-6 flex-col justify-center">
            <h2 className="text-2xl font-semibold text-[#2f2f2f] mb-4">Quick Enquiry</h2>
            <EnquiryForm
              formType="home-hero"
              inputClass="bg-white border border-gray-200 rounded-2xl px-3 py-3 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#6c5fcc]"
              buttonClass="bg-linear-to-b from-purple-600 to-purple-800 w-full text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition disabled:opacity-60"
            />
          </div>
        </div>

        {/* Mobile CTA */}
         <div
            className="fade-up flex lg:hidden flex-col gap-3 my-8"
            style={{ animationDelay: "0.22s" }}
          >
            {CONTACT_ITEMS.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="flex items-center gap-2.5 text-sm text-[#4a4a4a] hover:text-purple-600 transition-colors group"
              >
                <span className="w-7 h-7 rounded-full bg-purple-50 flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors">
                  <HugeiconsIcon icon={item.icon} size={14} className="text-purple-500" />
                </span>
                <span className="font-medium">{item.label}</span>
              </a>
            ))}
          </div>
        <div
          className="fade-up block lg:hidden mt-5 bg-linear-to-b from-purple-800 to-purple-700 text-white rounded-xl px-5 py-6 w-full shadow-lg"
          style={{ animationDelay: "0.45s" }}
        >
          <div className="text-xl font-medium flex items-center justify-between group cursor-pointer">
            <button onClick={() => setIsOpen(true)}>Quick Enquiry</button>
            <button onClick={() => setIsOpen(true)} className="ml-1 group-hover:translate-x-1 transition">→</button>
          </div>
        </div>
      </section>

      <QuickEnquirySheet isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}

export default Herov2;
