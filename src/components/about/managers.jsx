"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Home01Icon,
  SparklesIcon,
  FavouriteIcon,
  Sun01Icon,
} from "@hugeicons/core-free-icons";

import Team from "./Team";
import { Bus03Icon, StoreLocation01Icon, Tree02Icon } from "@hugeicons/core-free-icons/index";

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

export default function AboutDetails() {
const features = [
  { icon: Home01Icon, text: "Dementia Care" },
  { icon: SparklesIcon, text: "Up to 58 Residents" },
  { icon: StoreLocation01Icon, text: "Worthing" },
  { icon: Sun01Icon, text: "Daily Activities" },
  { icon: Tree02Icon, text: "Secure Garden" },
  { icon: Bus03Icon, text: "TNG On Tour" },
];

  return (
    <section className="pt-10 lg:pt-28 relative bg-white overflow-x-hidden">
      {/* 🌸 soft background blob */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-linear-to-b from-white to-[#f5ebff] rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* TOP */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <FadeUp>
            <div className="max-w-xs md:max-w-full">
              <p className="uppercase text-xs tracking-wider">
                About The New Grange
              </p>

              <h3 className="font-semibold text-[28px] sm:text-[38px] md:text-[48px] text-[#2d1b4e] leading-[1.2] mb-6">
  Creating <span className="italic text-[#7c3aed]">Meaningful Moments</span>
</h3>

              <p className="text-[#5b4b7a] leading-[1.9] mb-6">
  The New Grange is a multi-award-winning residential dementia care home on Homefield Road in Worthing, close to the seafront and the main hospital. Part of Haven Care Home Management, we provide 24-hour residential dementia care, rather than nursing care, for people aged 65 and over, and work alongside external healthcare professionals.
</p>

              <p className="text-[#5b4b7a] leading-[1.9] mb-6">
                Our home offers{" "}
                <span className="text-[#2d1b4e] font-medium">
                  comfortable bedrooms
                </span>
                , some with double occupancy, each one ready to be filled with your loved one's own photos and treasured belongings. We are registered to accommodate up to 58 residents.
              </p>

              <p className="text-[#5b4b7a] leading-[1.9] mb-6">
  Our owners have continually invested in furnishing and improving the home, so it stays a comfortable, safe and relaxing place for residents, and a welcoming one for the families who visit them.
</p>

              <div className="w-16 h-px bg-[#7c3aed]/40 mt-8"></div>
            </div>
            
          </FadeUp>

          {/* RIGHT FEATURES (FLOATING STYLE) */}
          <FadeUp delay={120}>
            <div className="relative w-full overflow-hidden">

              {/* LEFT FOG (mobile only) */}
              <div className="pointer-events-none absolute left-0 top-0 h-full w-12 z-10 bg-gradient-to-r from-white to-transparent md:hidden" />

              {/* RIGHT FOG (mobile only) */}
              <div className="pointer-events-none absolute right-0 top-0 h-full w-12 z-10 bg-gradient-to-l from-white to-transparent md:hidden" />

              {/* MOBILE SCROLL */}
              <div className="flex lg:hidden gap-6 animate-scroll whitespace-nowrap">
                {[...features, ...features].map((item, i) => {
                  const tilt = [
                    "rotate-0",
                    "rotate-2",
                    "-rotate-2",
                    "rotate-1",
                    "-rotate-1",
                    "rotate-2",
                  ];

                  return (
                    <div key={i} className="text-center flex-shrink-0">
                      <div
                        className={`w-[90px] h-[90px] rounded-full bg-white border border-[#ede8f5] flex flex-col items-center justify-center text-center shadow-inner ${tilt[i % tilt.length]}`}
                      >
                        <HugeiconsIcon
                          icon={item.icon}
                          size={40}
                          className="text-[#7c3aed] mb-1"
                        />
                      </div>

                      <p className="mt-2 text-[10px] text-[#2d1b4e84] leading-tight px-2">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* DESKTOP GRID (original untouched) */}
              <div className="hidden lg:flex lg:flex-wrap justify-center gap-8">
                {features.map((item, i) => {
                  const tilt = [
                    "rotate-0",
                    "rotate-2",
                    "-rotate-2",
                    "rotate-1",
                    "-rotate-1",
                    "rotate-2",
                  ];

                  return (
                    <div key={i} className="text-center">
                      <div
                        className={`w-[110px] h-[110px] rounded-full bg-white border border-[#ede8f5] flex flex-col items-center justify-center text-center shadow-inner hover:shadow-xl transition-all duration-300 hover:scale-105 ${tilt[i]}`}
                      >
                        <HugeiconsIcon
                          icon={item.icon}
                          size={50}
                          className="text-[#7c3aed] mb-1"
                        />
                      </div>

                      <p className="mt-2 text-[11px] text-[#2d1b4e84] leading-tight px-2">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* MIDDLE */}
        <div className="mt-24 grid md:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <FadeUp delay={0}>
            <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/assets/IMG/PEOPLE/C_W_R.webp" sizes="(max-width: 1023px) 100vw, 600px"
                alt="Residents enjoying an activity at The New Grange"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
          </FadeUp>

          {/* TEXT */}
          <FadeUp delay={120}>
            <div>
              <h3 className=" text-[30px] text-[#2d1b4e] mb-4">
                Every Day, Gently Cared For
              </h3>

              <p className="text-[#5b4b7a] leading-[1.8] mb-4">
  Barry, our chef since 2010, cooks four fresh meals every day, from breakfast through to evening tea and sandwiches, with choices at every sitting and every diet catered for.
</p>

              <p className="text-[#5b4b7a] leading-[1.8] mb-4">
  Our secluded rear garden and decking, cosy lounges, reminiscence room and in-house hair salon give residents plenty of places to relax, chat and feel at home.
</p>

              <p className="text-[#5b4b7a] leading-[1.8]">
  Our weekly activities, visiting entertainers and TNG On Tour minibus trips to places like Amberley Museum and Brighton keep life interesting, sociable and full of moments to treasure.
</p>
            </div>
          </FadeUp>
        </div>

        {/* TEAM */}
        <Team />
      </div>
    </section>
  );
}
