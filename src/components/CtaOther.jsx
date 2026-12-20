'use client'

import { HugeiconsIcon } from "@hugeicons/react";
import {
  HeartAddIcon,
  UserGroupIcon,
  Home01Icon,
  Leaf01Icon,
} from "@hugeicons/core-free-icons";
import {
  AiVideoIcon,
  Call02Icon,
} from "@hugeicons/core-free-icons/index";

import Link from "next/link";
import { BOOK_VISIT_URL, CHECK_AVAILABILITY_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import Image from "next/image";

import Bg from "../../public/assets/IMG/EXT/Bus_Stop_Far.webp";

export default function CtaOther() {
  const features = [
    {
      icon: HeartAddIcon,
      title: "Excellence in Dementia Care",
    },
    {
      icon: UserGroupIcon,
      title: "A Team Who Feel Like Family",
    },
    {
      icon: Home01Icon,
      title: "A Home Near the Sea",
    },
    {
      icon: Leaf01Icon,
      title: "Peace of Mind for You",
    },
  ];

  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24 px-4">
      <div className="max-w-7xl mx-auto text-center">

        {/* CTA CARD */}
        <div className="relative overflow-hidden rounded-[2rem] px-6 sm:px-10 md:px-16 py-16 md:py-20">

          {/* BG IMAGE */}
          <Image
            src={Bg}
            alt="The New Grange dementia care home"
            fill
            sizes="(max-width: 1279px) 100vw, 1280px"
            className="object-cover"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/45 z-[1]" />

          {/* PURPLE GRADIENT FADE */}
          <div className="absolute inset-0 z-[2] bg-gradient-to-br from-[#5b3fa3]/70 via-[#6d46bf]/45 to-[#a45ae0]/55" />

          {/* SOFT RADIAL LIGHT */}
          <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-400/20 blur-3xl rounded-full z-[2]" />
          <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-pink-400/20 blur-3xl rounded-full z-[2]" />

          {/* CONTENT */}
          <div className="relative z-10 max-w-3xl mx-auto">

            {/* HEADING */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-white leading-tight">
              You Are Always Welcome Here
            </h2>

            {/* SUBTEXT */}
            <p className="mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed">
              Whether you are just beginning to explore care or know it is time,
              we would love to show you around The New Grange, introduce you to the
              team and answer every question, at whatever pace feels right for you.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex justify-center gap-4 flex-wrap">

              <Link
                href={BOOK_VISIT_URL}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#5b3fa3] text-sm sm:text-base font-semibold transition-all duration-300 hover:bg-purple-100 hover:scale-[1.03]"
              >
                Book a Visit
              </Link>

              <Link
                href={CHECK_AVAILABILITY_URL}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm sm:text-base font-medium transition-all duration-300 hover:bg-white hover:text-[#5b3fa3] hover:scale-[1.03]"
              >
                Check Availability
              </Link>

              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm sm:text-base font-medium transition-all duration-300 hover:bg-white hover:text-[#5b3fa3] hover:scale-[1.03]"
              >
                <HugeiconsIcon icon={Call02Icon} size={18} />
                Call {PHONE_DISPLAY}
              </a>

              <Link
                href="/"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm sm:text-base font-medium transition-all duration-300 hover:bg-white hover:text-[#5b3fa3] hover:scale-[1.03]"
              >
                Virtual Tour

                <HugeiconsIcon
                  icon={AiVideoIcon}
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

            </div>
          </div>
        </div>

        {/* FEATURES */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-linear-to-br from-purple-700 to-purple-500 mb-4">
                <HugeiconsIcon
                  icon={item.icon}
                  size={26}
                  className="text-[#ffffff]"
                />
              </div>

              <p className="text-sm sm:text-base text-[#2f3e34] font-medium">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
