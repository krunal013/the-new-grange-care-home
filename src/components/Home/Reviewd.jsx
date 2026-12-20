"use client"
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CareHomeUk from "../../../public/assets/images/Brand/carehomecouk_Logo_Text.svg";
import OpenScore from "../../../public/assets/images/Brand/NewGrangeScore.png";
import Qr from "../../../public/assets/images/Brand/Qr.png"
import { HugeiconsIcon } from "@hugeicons/react";
import { CAREHOME_REVIEWS_URL, CAREHOME_SUBMIT_URL, CQC } from "@/lib/site";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons/index";

const useFadeUp = (threshold = 0.12) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
};

const FadeUp = ({ children, delay = 0, className = "" }) => {
  const [ref, visible] = useFadeUp(0.12);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(28px)",
        transition: `opacity 0.65s ease, transform 0.65s ease`,
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
};

/* ── CQC Widget ── */
function CQCWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    // Remove any previously injected script to avoid duplicates on HMR
    const existing = document.getElementById("cqc-widget-script");
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.id = "cqc-widget-script";
    script.type = "text/javascript";
    script.src =
      "https://www.cqc.org.uk/sites/all/modules/custom/cqc_widget/widget.js?data-id=1-131448689&data-host=https://www.cqc.org.uk&type=location";
    containerRef.current.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return <div ref={containerRef} className="cqc-widget-wrapper" />;
}

/* ── Food Hygiene Widget ── */
function FoodHygieneWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const script = document.createElement("script");
    script.id = "fhrs-widget-script";
    script.src = "https://ratings.food.gov.uk/embed/embed-badge.js";

    script.setAttribute("data-business-id", "574803");
    script.setAttribute("data-rating-style", "3");
    script.setAttribute("data-welsh", "false");

    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(script);

    return () => script.remove();
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex justify-center items-center"
    />
  );
}

/* ── Google Star Rating ── */
function StarRating({ rating = 4.1, max = 5 }) {
  const stars = [];
  for (let i = 1; i <= max; i++) {
    const fill = Math.min(1, Math.max(0, rating - (i - 1)));
    if (fill >= 1) {
      // Full star
      stars.push(
        <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6">
          <polygon
            points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
            fill="#FBBC04"
            stroke="#FBBC04"
            strokeWidth="1"
          />
        </svg>
      );
    } else if (fill > 0) {
      // Partial star
      const id = `partial-${i}`;
      stars.push(
        <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6">
          <defs>
            <linearGradient id={id}>
              <stop offset={`${fill * 100}%`} stopColor="#FBBC04" />
              <stop offset={`${fill * 100}%`} stopColor="#e0e0e0" />
            </linearGradient>
          </defs>
          <polygon
            points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
            fill={`url(#${id})`}
            stroke="#FBBC04"
            strokeWidth="0.5"
          />
        </svg>
      );
    } else {
      // Empty star
      stars.push(
        <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6">
          <polygon
            points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
            fill="#e0e0e0"
            stroke="#e0e0e0"
            strokeWidth="1"
          />
        </svg>
      );
    }
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
}

/* ── Google Review Card ── */
function GoogleReviewCard() {
  const GOOGLE_REVIEW_LINK =
    "https://www.google.com/search?q=New+Grange+Dementia+Care+Home+&sca_esv=0e3d894af36a51f2&sxsrf=AKL5yDgAuzVA8kMPHWBvw2u0yqNfFKr09w%3A1796840827378&ei=e50Za6GwFqHXseMPipvr0Qc&biw=1470&bih=764&uact=5&oq=New+Grange+Dementia+Care+Home+&gs_lp=Egxnd3Mtd2l6LXNlcnAiHk5ldyBHcmFuZ2UgRGVtZW50aWEgQ2FyZSBIb21lIDIGEAAYFhgeMgYQABgWGB4yCxAAGIAEGIoFGIYDMgsQABiABBiKBRiGAzILEAAYgAQYigUYhgMyCxAAGIAEGIoFGIYDMgUQABjvBTIFEAAY7wUyBRAAGO8FSMAyUNMOWL8tcAF4AZABAJgB2AKgAfATqgEHMC42LjQuMrgBA8gBAPgBAZgCB6ACgAnCAgoQABhHGNYEGLADwgIIEAAYgAQYogTCAggQABiJBRiiBJgDAIgGAZAGApIHBTEuNC4yoAerL7IHBTAuNC4yuAf2CMIHBTAuMy40yAcbgAgB&sclient=gws-wiz-serp#lrd=0x48759876d38bae45:0x484191957677fb6d,3,,,,";

  return (
    <a
      href={GOOGLE_REVIEW_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full"
    >
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-inner h-full flex flex-col items-center justify-center gap-4 transition cursor-pointer">

        <div className="relative w-52 h-52">
          <svg viewBox="0 0 100 100" className="w-full h-full" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="50" cy="50" r="44" fill="none" stroke="#e8eaed" strokeWidth="3" />

            <circle cx="50" cy="50" r="44" fill="none" stroke="#EA4335" strokeWidth="3"
              strokeDasharray="69 207" strokeDashoffset="0" strokeLinecap="butt" />

            <circle cx="50" cy="50" r="44" fill="none" stroke="#4285F4" strokeWidth="3"
              strokeDasharray="69 207" strokeDashoffset="-69" strokeLinecap="butt" />

            <circle cx="50" cy="50" r="44" fill="none" stroke="#FBBC05" strokeWidth="3"
              strokeDasharray="69 207" strokeDashoffset="-138" strokeLinecap="butt" />
              

            <circle cx="50" cy="50" r="44" fill="none" stroke="#34A853" strokeWidth="3"
              strokeDasharray="69 207" strokeDashoffset="-207" strokeLinecap="butt" />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
            <span className="text-[#2f2f2f] font-medium text-[16px] leading-tight">Write a</span>
            <span className="text-[#2f2f2f] font-medium text-[16px] leading-tight">review on</span>

            <div className="flex items-center gap-0 text-3xl font-medium tracking-tight select-none mt-0.5">
              <span style={{ color: "#4285F4" }}>G</span>
              <span style={{ color: "#EA4335" }}>o</span>
              <span style={{ color: "#FBBC05" }}>o</span>
              <span style={{ color: "#4285F4" }}>g</span>
              <span style={{ color: "#34A853" }}>l</span>
              <span style={{ color: "#EA4335" }}>e</span>
            </div>
          </div>
        </div>

        <StarRating rating={5} />

        <p className="text-xl text-gray-500 font-semibold">4.8 / 5.0</p>
      </div>
    </a>
  );
}

/* ── Main Section ── */
function Reviewd() {
  return (
    <section className="w-full py-8 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-0">

        {/* Heading */}
      <FadeUp className="text-left mb-12">
  <h2 className="text-3xl md:text-5xl font-semibold text-[#2f2f2f]">
    Trusted <span className="text-[#7c3aed]">Care & Recognition</span>
  </h2>

  <p className="text-[#6b6b6b] mt-3 text-sm md:text-base">
    Independent reviews and trusted ratings reflecting our commitment to safe, compassionate care.
  </p>
</FadeUp>

        {/* Cards Grid */}
<div className="flex flex-col gap-6">

  {/* Top Row - 3 Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">

    {/* 1 — CQC */}
    <FadeUp delay={0} className="h-full">
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-inner flex flex-col justify-center items-center h-full min-h-[260px]">
        <CQCWidget />
        <p className="mt-4 text-center text-sm text-gray-600">
          Report published {CQC.reportDate}.{" "}
          <a
            href={CQC.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-purple-700 underline"
          >
            Read our CQC report
          </a>
        </p>
      </div>
    </FadeUp>

    {/* 2 — carehome.co.uk */}
    <FadeUp delay={100} className="h-full">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-inner flex flex-col justify-between h-full">

        <div>
          <div className="mb-6">
            <Image
              src={CareHomeUk} sizes="200px"
              alt="Carehome.co.uk reviews logo"
              className="h-10 w-auto "
            />
          </div>

          {/* <h3 className="font-semibold text-lg text-[#2f2f2f] mb-6">
            New Grange
          </h3> */}

          <div className="flex items-center gap-6 mb-6">
            <div className="w-16 h-16 flex items-center justify-center rounded-full border-4 border-blue-500 text-blue-600 font-semibold text-lg shrink-0">
              9.0
            </div>

            <div className="text-sm text-gray-600 leading-snug">
              <p className="font-medium text-[#2f2f2f]">
                carehome.co.uk Review Score
              </p>
              <p>
                for New Grange{" "}
                <a
                  href={CAREHOME_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium hover:underline"
                >
                  89 reviews
                </a>
              </p>
            </div>
          </div>

          <a
            href={CAREHOME_SUBMIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition"
          >
            Write a Review
          </a>
        </div>

        <a
          href={CAREHOME_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-gray-400 text-xs font-medium hover:underline mt-6"
        >
          © 2026 carehome.co.uk
        </a>
      </div>
    </FadeUp>

    {/* 3 — Google Reviews */}
    <FadeUp delay={200} className="h-full">
      <GoogleReviewCard />
    </FadeUp>
  </div>

  {/* Bottom Row - Centered 2 Cards */}
  <div className="flex flex-col sm:flex-row justify-center gap-6">

    {/* 4 — Food Hygiene */}
    <FadeUp delay={300} className="h-full w-full sm:max-w-[420px]">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-inner flex flex-col justify-center items-center h-full min-h-[260px] overflow-hidden">
        <div
          className="fhrs-widget-outer w-full flex items-center justify-center"
          style={{ transform: "scale(0.85)", transformOrigin: "center center" }}
        >
          <FoodHygieneWidget />
        </div>
      </div>
    </FadeUp>

    {/* 5 — PAMMS */}
    <FadeUp delay={400} className="h-full w-full sm:max-w-[420px]">
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-inner flex items-center justify-center h-full max-h-[257px]">
        <Image
          src={OpenScore} sizes="232px"
          alt="OpenScore Logo"
          className="w-58 h-auto object-contain"
        />
      </div>
    </FadeUp>

<FadeUp delay={500} className="h-full w-full sm:max-w-[420px]">
  <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-inner flex flex-col items-center justify-center h-full min-h-[257px] gap-4">
    <Image
      src={Qr} sizes="160px"
      alt="QR Code to leave a review"
      className="w-40 h-40 object-contain"
    />
    <p className="text-md text-gray-700 font-medium text-center tracking-wide">
      Help other families find trusted care! 
    </p>
  </div>
</FadeUp>
  </div>
</div>
      </div>
    </section>
  );
}

export default Reviewd;
