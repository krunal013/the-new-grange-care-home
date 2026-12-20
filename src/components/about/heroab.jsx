"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import AboutImg from "../../../public/assets/IMG/EXT/Home.webp";
import Two from "../../../public/assets/IMG/EXT/Garden.webp";
import Three from "../../../public/assets/IMG/EXT/Garden2.webp";
import Four from "../../../public/assets/IMG/EXT/Tables_Garden.webp";
import Five from "../../../public/assets/IMG/EXT/DroneShot.webp";
import Link from "next/link";
import { BOOK_VISIT_URL } from "@/lib/site";

const images = [AboutImg, Two, Three, Four, Five];

// duplicate for seamless loop
const loopImages = [...images, ...images];

function AboutHeroSplit() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full pt-25 lg:pt-40 py-20 px-6 md:px-12 lg:px-20 bg-[#f9f7fb] overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-10 items-center">

        {/* LEFT */}
        <div className="md:col-span-2">
          <h1 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">
            Life Still Feels Familiar.
          </h1>

          <p className="mt-5 text-gray-600 text-sm md:text-lg">
            At The New Grange, your loved one is surrounded by familiar faces, gentle routines and the little comforts of home. We are a multi-award-winning dementia care home in Worthing, where life is lived with dignity, laughter and care.
          </p>

          <div className="mt-7 flex gap-4 flex-wrap">
            <Link href={BOOK_VISIT_URL} className="bg-black cusrsor-pointer active:scale-95 text-white px-6 py-3 rounded-full text-md font-medium hover:bg-gray-800 transition">
              Book a Visit
            </Link>

            <Link href={"/facilities"} className="border cusrsor-pointer active:scale-95 border-gray-300 px-6 py-3 rounded-full text-md font-medium hover:bg-gray-100 transition">
              Our facilities
            </Link>
          </div>
        </div>

        {/* RIGHT SLIDER */}
        <div className="md:col-span-3 overflow-hidden rounded-tl-[55px] rounded-br-[55px] shadow-xl h-[420px] md:h-[520px] relative">

          <motion.div
            className="flex h-full"
            animate={{
              x: `-${(index % images.length) * 100}%`,
            }}
            transition={{
              ease: "easeInOut",
              duration: 0.8,
            }}
          >
            {loopImages.map((img, i) => (
              <div
                key={i}
                className="min-w-full h-full relative"
              >
                <Image
                  src={img} sizes="(max-width: 767px) 100vw, 760px"
                  alt="Care home"
                  fill
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            ))}
          </motion.div>

          {/* subtle overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </div>

      </div>
    </section>
  );
}

export default AboutHeroSplit;
