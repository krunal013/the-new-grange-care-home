'use client'
import React from 'react'
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Int from "../../../public/assets/IMG/INT/RoomSofa.webp";
import Link from 'next/link';
import { BOOK_VISIT_URL, CHECK_AVAILABILITY_URL, REFERRAL_URL } from "@/lib/site";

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
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

function ServiceCta() {
  return (
    <>
            <section className="bg-white max-w-7xl mx-auto">
        
              {/* HEADER */}
         <FadeUp className="relative overflow-hidden bg-purple-50 py-12  px-4 sm:px-6 lg:px-10 rounded-2xl lg:rounded-[35px] mb-10 mx-4 sm:mx-6 lg:mx-0">

  {/* ✅ MOBILE IMAGE (visible only on small screens) */}
  

  {/* ✅ DESKTOP IMAGE (your original style) */}
  <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-[55%]">
    <Image
      src={Int} sizes="(max-width: 1023px) 100vw, 55vw"
      alt="Care home environment"
      fill
      priority
      className="object-cover"
    />

    <div className="absolute inset-0 bg-gradient-to-l from-transparent via-purple-50/60 to-purple-50 w-[70%]" />
  </div>

  {/* CONTENT */}
  <div className="relative max-w-7xl mx-auto">
    <div className="flex flex-col lg:flex-row lg:justify-between gap-6 lg:gap-10">

      {/* LEFT */}
      <div className="max-w-2xl z-10">
        <span className="text-[11px] tracking-[0.2em] uppercase text-[#7c3aed]">
          Our Care
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-[56px] font-semibold text-[#2d1b4e] mt-4 leading-snug">
          Care You Can Trust,{" "}
          <span className="italic text-[#7c3aed] block sm:inline">
             Love You Can Feel
          </span>
        </h1>

        <p className="text-[#5b4b7a] text-sm sm:text-base md:text-lg leading-relaxed mt-4 max-w-xl">
          At The New Grange, we provide 24-hour residential dementia care for people aged 65 and over. Our long-serving team takes the time to know your loved one as a person, so every day feels safe, familiar and full of kindness.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link href={BOOK_VISIT_URL} className="bg-[#7c3aed] text-white px-6 py-3 rounded-full text-sm font-medium hover:opacity-90 transition">
            Book a Visit
          </Link>

          <Link href={CHECK_AVAILABILITY_URL} className="border border-[#7c3aed] text-[#7c3aed] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#7c3aed] hover:text-white transition">
            Check Availability
          </Link>

          <Link href={REFERRAL_URL} className="border border-[#7c3aed] text-[#7c3aed] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#7c3aed] hover:text-white transition">
            Make a Referral
          </Link>
        </div>
      </div>

    </div>
  </div>

  <div className="relative w-full h-[240px] sm:h-[300px] lg:hidden rounded-xl overflow-hidden mt-6">
    <Image
      src={Int} sizes="(max-width: 1023px) 100vw, 55vw"
      alt="Care home environment"
      fill
      className="object-cover"
    />
  </div>
</FadeUp>
            </section>
    </>
  )
}

export default ServiceCta
