"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Butterfly from "../../../public/assets/images/Home/flowerprop.png";
import Rcare from "../../../public/assets/IMG/PEOPLE/Caretaker_with_resident.webp";
import Dcare from "../../../public/assets/IMG/PEOPLE/Dance3.webp";
import Support from "../../../public/assets/IMG/PEOPLE/Resident_Guesture.webp";
import Link from "next/link";
import { CiLocationArrow1 } from "react-icons/ci";
import useReveal from "@/ui/useReveal"; // 👈 hook

const services = [
  {
    title: "Residential Dementia Care",
    desc: "A settled, long-term home for people aged 65 and over living with dementia, where familiar faces, gentle routines and personal belongings help your loved one feel safe and at ease.",
    img: Rcare,
  },
  {
    title: "Person-Centred Support",
    desc: "Every resident has their own care plan, built around their history, preferences and personality, and reviewed regularly so their care grows with them.",
    img: Dcare,
  },
  {
    title: "24-Hour Care & Comfort",
    desc: "Day or night, a caring face is always close by. Our team is here around the clock to offer reassurance, personal care and a kind word whenever it is needed.",
    img: Support,
  },
];

const CareSection = () => {
  const sectionRef = useRef(null);

  // 👇 apply reveal animation
  useReveal(sectionRef, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
  });

  return (
    <section
      ref={sectionRef}
      className="lg:pt-24 bg-[#fafaf7] relative overflow-hidden rounded-t-[55px]"
    >
      {/* 🌸 Decorative Flower */}
      <div className="absolute top-30 lg:top-5 right-10 h-30 w-30 lg:h-58 lg:w-58 pointer-events-none opacity-40 z-0 scale-110">
        <Image src={Butterfly} alt="Flower prop" sizes="232px" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-0">
        {/* Heading */}
        <div className="max-w-2xl mb-16">
          <h2 className="reveal text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            How We <span className="text-purple-600">Care for Your Family</span>
          </h2>
          <p className="reveal text-gray-600 text-lg">
            The New Grange is registered to accommodate up to 58 residents.
            We take time to understand who your loved one is, not just their
            diagnosis, so they can live each day with comfort, purpose and dignity.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="reveal relative bg-white rounded-3xl min-h-125 flex flex-col justify-between border border-gray-300 hover:-translate-y-1 transition duration-300"
            >
              {/* Image */}
              <div className="w-full p-3">
                <Image
                  src={service.img} sizes="(max-width: 767px) 100vw, 400px"
                  alt={service.title}
                  className="w-full aspect-[16/10] object-cover rounded-2xl"
                />
              </div>

              {/* Content */}
              <div className="px-6 space-y-3">
                <h3 className="text-2xl font-medium text-gray-900 leading-snug">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-lg leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* CTA */}
              <div className="px-6 pb-6 pt-4">
                <Link
                  href="/our-care"
                  className="flex items-center justify-between text-sm text-gray-600 group"
                >
                  <span className="tracking-wide group-hover:text-purple-600 transition">
                    Discover More
                  </span>

                  <span className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 group-hover:border-purple-500 group-hover:bg-purple-50 transition">
                    <CiLocationArrow1 className="text-base text-gray-700 group-hover:text-purple-600" />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareSection;
