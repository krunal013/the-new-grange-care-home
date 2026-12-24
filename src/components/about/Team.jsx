"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Team() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;

      const imagesTop = gsap.utils.toArray(".img-top");
      const imagesBottom = gsap.utils.toArray(".img-bottom");

      imagesTop.forEach((el) => {
        gsap.to(el, {
          y: isMobile ? -30 : -80,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            scrub: true,
          },
        });
      });

      imagesBottom.forEach((el) => {
        gsap.to(el, {
          y: isMobile ? 30 : 80,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const blocks = [
    {
      id: "leadership",
      title: "A Team That Feels Like Family",
      desc1:
        "Our Manager and Deputy Manager have been at The New Grange since 2011, two other team members since 2010, and most of the team since 2015 and 2016. That kind of loyalty is rare, and it means your loved one is cared for by familiar faces who truly know them.",
      desc2:
        "We look after one another as well as the residents, and that warmth is something families tell us they feel the moment they walk through the door.",
      images: [
        {
          src: "/assets/IMG/PEOPLE/C2.webp",
          name: "Jeron Ulang",
          designation: "Deputy Manager",
        },
        {
          src: "/assets/IMG/PEOPLE/C3.webp",
          name: "Debora Scott",
          designation: "Senior Carer",
        },
      ],
    },
    {
      id: "care",
      title: "Familiar Faces, Every Single Day",
      desc1:
        "From a lively activities programme to Barry's home-cooked meals, every member of our team plays a part in making each day comfortable, interesting and full of small joys.",
      desc2:
        "Because we have worked together for so long, we notice the little things: a favourite song, a preferred cup of tea, a change in mood, and we always keep families in the loop.",
      images: [
        {
          src: "/assets/IMG/PEOPLE/C5.webp",
          name: "Nicola York",
          designation: "Head Housekeeper",
        },
        {
          src: "/assets/IMG/PEOPLE/C7.webp",
          name: "Nisha Gurung",
          designation: "Care Assistant",
        },
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-10 md:py-24 px-4 sm:px-6 md:px-12 lg:px-16"
    >
      {/* Heading */}
      <div className="text-center mb-14 md:mb-20">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#2d1b4e]">
          Meet The Team
        </h2>
        <p className="text-gray-700 mt-3 md:mt-4 max-w-lg mx-auto text-sm sm:text-base">
          The kind, familiar people who will get to know your loved one, and you.
        </p>
      </div>

      {/* Blocks */}
      {blocks.map((block, index) => {
        const isReverse = index % 2 !== 0;

        return (
          <div
            key={block.id}
            className="grid md:grid-cols-2 gap-10 md:gap-16 items-center mb-20 md:mb-32"
          >
            {/* Images */}
            <div
              className={`flex justify-center ${isReverse ? "md:order-2" : ""}`}
            >
              <div className="flex items-start justify-center gap-4 sm:gap-6">
                {/* Left image + label — all floats together */}
                <div className="img-top flex flex-col items-center gap-2 -translate-y-3 sm:-translate-y-4 md:-translate-y-6">
                  <div className="relative w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] md:w-[220px] md:h-[220px] lg:w-[260px] lg:h-[260px] rounded-xl md:rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={block.images[0].src}
                      alt={block.images[0].name}
                      fill
                      sizes="260px"
                      className="object-cover object-[50%_12%]"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-[#2d1b4e] font-medium text-sm md:text-lg leading-tight">
                      {block.images[0].name}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {block.images[0].designation}
                    </p>
                  </div>
                </div>

                {/* Right image + label — all floats together */}
                <div className="img-bottom flex flex-col items-center gap-2 translate-y-3 sm:translate-y-4 md:translate-y-6">
                  <div className="relative w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] md:w-[220px] md:h-[220px] lg:w-[260px] lg:h-[260px] rounded-xl md:rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={block.images[1].src}
                      alt={block.images[1].name}
                      fill
                      sizes="260px"
                      className="object-cover object-[50%_12%]"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-[#2d1b4e] font-medium text-sm md:text-lg leading-tight">
                      {block.images[1].name}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {block.images[1].designation}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div
              className={`${isReverse ? "md:order-1" : ""} text-center md:text-left`}
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-[#2d1b4e] mb-3 md:mb-4">
                {block.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-lg tex-jus leading-relaxed mb-3 md:mb-4">
                {block.desc1}
              </p>
              <p className="text-gray-600 text-sm md:text-lg tex-jus leading-relaxed">
                {block.desc2}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default Team;
