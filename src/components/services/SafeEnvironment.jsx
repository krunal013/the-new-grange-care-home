"use client";
import React from "react";
import Image from "next/image";
import Env from "../../../public/assets/IMG/EXT/Home.webp"; // use warm interior/exterior

function SafeEnvironment() {
  return (
    <div className="px-4 sm:px-6 lg:px-10">
    <section className="relative w-full max-w-[100vw] overflow-hidden rounded-l-2xl lg:rounded-l-[35px] mx-4 sm:mx-6 lg:mx-10 mb-16">
      {/* IMAGE WRAPPER */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={Env}
          alt="Safe and supportive care environment"
          fill
          className="object-cover scale-105"
        />
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#f3ecff]/95 via-[#f3ecff]/80 to-transparent pointer-events-none" />

      {/* CONTENT */}
      <div className="relative z-10 h-[420px] sm:h-[480px] lg:h-[560px] flex items-center px-6 sm:px-10 lg:px-16">
        <div className="max-w-xl">
          <span className="text-[16px] font-semibold tracking-[0.2em] uppercase text-[#7c3aed]">
            Our Environment
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2d1b4e] mt-3">
            Comfort in Every Corner
          </h2>

          <p className="mt-4 text-[#5b4b7a] text-sm sm:text-base leading-relaxed">
            From personalised bedrooms with a resident call bell system to cosy lounges, a Hydration Station, a hair salon and our secluded, secure garden, The New Grange is designed to feel calm, familiar and safe, so your loved one can simply relax and be themselves.
          </p>
        </div>
      </div>
    </section>
    </div>
  );
}

export default SafeEnvironment;
