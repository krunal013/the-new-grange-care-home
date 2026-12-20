"use client";

import Image from "next/image";
import React, { useRef } from "react";
import {
  HiOutlineUserGroup,
  HiOutlineShieldCheck,
  HiOutlineAcademicCap,
  HiOutlineHome,
} from "react-icons/hi2";
import Ext from "../../../public/assets/IMG/INT/Lounge.webp";
import useReveal from "@/ui/useReveal"; // 👈 your hook

const points = [
  {
    icon: HiOutlineUserGroup,
    text: "Multi-Award-Winning Dementia Care",
  },
  {
    icon: HiOutlineShieldCheck,
    text: "Secure, Calm & Familiar Surroundings",
  },
  {
    icon: HiOutlineAcademicCap,
    text: "A Team Together Since 2010",
  },
  {
    icon: HiOutlineHome,
    text: "Close to Worthing Seafront",
  },
];

const IntroductionSection = () => {
  const sectionRef = useRef(null);

  // 👇 apply reveal
  useReveal(sectionRef, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
  });

  return (
    <section aria-label="Care home highlights" ref={sectionRef} className="py-10 lg:py-24 bg-[#fafaf7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-0">

        {/* MOBILE + TABLET */}
        <div className="flex flex-col gap-12 lg:hidden">

          {/* IMAGE */}
          <div className="reveal relative w-full h-[300px] md:h-[420px]">
            <div className="relative w-full h-full rounded-[18px] overflow-hidden shadow-lg">
              <Image
                src={Ext} sizes="(max-width: 767px) 100vw, 50vw"
                alt="The New Grange dementia care home in Worthing"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* FEATURES */}
          <div className="grid grid-cols-2 gap-4 mx-auto">
            {points.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="reveal flex flex-col items-start gap-4 bg-linear-to-br from-purple-700 to-purple-500 rounded-2xl px-5 py-5 min-h-27 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 bg-white/10 shrink-0">
                    <Icon className="text-white text-xl" />
                  </div>

                  <p className="text-white text-sm font-semibold leading-snug">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-16 items-stretch">

          {/* IMAGE */}
          <div className="reveal relative h-full min-h-[500px]">
            <div className="relative w-full h-full rounded-[30px] overflow-hidden shadow-lg">
              <Image
                src={Ext} sizes="(max-width: 767px) 100vw, 50vw"
                alt="The New Grange dementia care home in Worthing"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* TEXT */}
          <div className="flex flex-col justify-center">
            <h2 className="reveal text-5xl text-gray-900 leading-tight font-semibold mb-6">
              Where Your Loved One <br /> Is Known & Cherished
            </h2>

            <p className="reveal text-gray-600 text-lg leading-relaxed mb-8">
              Choosing care for someone you love is never easy. At The New Grange, close to Worthing seafront, we offer 24-hour residential dementia care in a safe, relaxed and caring home, where your mum, dad or partner is gently supported to enjoy each day, and you can feel at peace knowing they're in good hands.
            </p>

            <div className="flex gap-10 mt-4">
              <div className="reveal">
                <p className="text-3xl font-semibold text-gray-900">Up to 58</p>
                <p className="text-md text-gray-500">Residents, Registered Capacity</p>
              </div>
              <div className="reveal">
                <p className="text-3xl font-semibold text-gray-900">24/7</p>
                <p className="text-md text-gray-500">Care Support</p>
              </div>
            </div>
          </div>

          {/* FEATURES */}
          <div className="flex flex-col justify-center gap-6">
            {points.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="reveal flex w-fit items-center gap-4 bg-linear-to-r from-purple-700 to-purple-500 rounded-full px-6 py-4"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/30">
                    <Icon className="text-white text-xl" />
                  </div>

                  <p className="text-white font-semibold whitespace-nowrap">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default IntroductionSection;
