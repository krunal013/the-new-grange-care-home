"use client";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Flower from "@/../public/assets/images/Home/flowerprop.png";
import Link from "next/link";
import QuickEnquirySheet from "@/ui/QuickEnquirySheet";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon, Location01Icon, Call02Icon, Mail01Icon } from "@hugeicons/core-free-icons/index";
import TurnstileCaptcha from "../common/TurnstileCaptcha";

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
  const [fullName, setFullName]             = useState("");
  const [email, setEmail]                   = useState("");
  const [phone, setPhone]                   = useState("");
  const [subject, setSubject]               = useState("");
  const [message, setMessage]               = useState("");
  const [loading, setLoading]               = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  useEffect(() => { setMounted(true); }, []);

  function handlePlayClick(e) {
    e.preventDefault();
    e.stopPropagation();
    setShowVideoModal(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!fullName || !email || !phone) {
      alert("Please fill in your name, email, and phone number.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "home-hero",
          fullName,
          email,
          phone,
          subject,
          message,
          turnstileToken,
        }),
      });

      const result = await response.json();

if (!response.ok) {
  alert(result.message);
  return;
}

      if (response.ok && result.success) {
        alert("Thank you! Your enquiry has been received.");
        setFullName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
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

          {/* Col 1 — Headline */}
          <h1
            className="fade-up text-4xl md:text-5xl lg:text-6xl font-semibold text-[#2f2f2f] leading-tight shrink-0"
            style={{ animationDelay: "0.15s" }}
          >
           A Safe, Loving Home <br />
            for the One <span className="text-purple-600">You Love</span>
          </h1>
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
          <Image src={Flower} alt="Decorative floral element" className="w-25 md:w-32" priority />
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
              autoPlay muted loop playsInline preload="metadata"
              poster="/assets/video/HHpromo-poster.webp"
            >
              <source src="/assets/video/HHpromo.webm" type="video/webm" />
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
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text"  placeholder="Name"    value={fullName} onChange={(e) => setFullName(e.target.value)} required className="border border-gray-200 rounded-2xl px-3 py-4 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#6c5fcc]" />
              <input type="tel"   placeholder="Phone"   value={phone} onChange={(e) => setPhone(e.target.value)} required className="border border-gray-200 rounded-2xl px-3 py-4 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#6c5fcc]" />
              <input type="email" placeholder="Email"   value={email} onChange={(e) => setEmail(e.target.value)} required className="border border-gray-200 rounded-2xl px-3 py-4 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#6c5fcc]" />
              <input type="text"  placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="border border-gray-200 rounded-2xl px-3 py-4 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#6c5fcc]" />
              <textarea placeholder="Message" rows="3" value={message} onChange={(e) => setMessage(e.target.value)} className="w-full border border-gray-200 rounded-2xl px-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#6c5fcc] resize-none" />
              <TurnstileCaptcha
  onVerify={(token) => setTurnstileToken(token)}
/>
              <button type="submit" disabled={loading} className="bg-linear-to-b from-purple-600 to-purple-800 w-full text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition">
                {loading ? "Sending..." : "Send Enquiry"}
              </button>
            </form>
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
            <button onClick={() => setIsOpen(true)}>Quick Inquiry</button>
            <button onClick={() => setIsOpen(true)} className="ml-1 group-hover:translate-x-1 transition">→</button>
          </div>
        </div>
      </section>

      <QuickEnquirySheet isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}

export default Herov2;
