"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";


import Dem from '../../../public/assets/IMG/INT/Room6.webp'
import Res from '../../../public/assets/images/ExtraImages/D_W_R_4.webp'
import Sup from '../../../public/assets/IMG/PEOPLE/Caretaker_with_resident.webp'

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

export default function CareServicesSection() {
  const sections = [
  {
    title: "Specialist Dementia Care",
    desc: "Every resident has a person-centred care plan that reflects their life story, needs and preferences, reviewed regularly so care evolves with them. Reminiscence therapy, familiar faces and gentle routines help residents at The New Grange feel safe, understood and valued.",
    img: Res,
    alt: "A carer and a resident smiling as they dance together",
    position: "50% 36%",
    tags: [
      "Person-centred care plans",
      "Reminiscence therapy",
      "Regular reviews",
    ],
  },

  {
    title: "Comfortable Residential Living",
    desc: "The New Grange is a warm, relaxed home close to Worthing seafront. Residents personalise their rooms with treasured belongings, enjoy four home-cooked meals a day and fill their week with activities, entertainment and days out.",
    img: Dem,
    tags: [
      "Personalised bedrooms",
      "Four fresh meals a day",
      "Days out on our minibus",
    ],
  },

  {
    title: "24-Hour Care & Reassurance",
    desc: "Our team is here day and night. Digital care planning with real-time recording, risk assessments and automatic alerts means less paperwork and more time spent with residents, and hospital packs are ready if ever they are needed.",
    img: Sup,
    tags: [
      "24/7 support",
      "Digital care records",
      "Peace of mind",
    ],
  },
];

  return (
    <section className="bg-white max-w-7xl mx-auto">

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 lg:px-5">
        <div className="space-y-14 sm:space-y-16 lg:space-y-24">

          {sections.map((item, i) => (
            <div
              key={i}
              className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center border-b border-gray-200 pb-10 sm:pb-14 lg:pb-16"
            >

              {/* TEXT */}
              <FadeUp delay={0} className="order-2 md:order-1">
                <h3 className="text-2xl md:text-3xl lg:text-[40px] font-semibold text-[#2d1b4e] mb-4 sm:mb-6">
                  {item.title}
                </h3>

                <p className="text-[#5b4b7a] text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8">
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-full bg-[#f3effc] text-[#6b5a8e]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </FadeUp>

              {/* IMAGE */}
              <FadeUp delay={120} className="order-1 md:order-2">
                <div className="relative w-full h-[220px] sm:h-[260px] md:h-[300px] lg:h-[340px] rounded-xl overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.alt ?? item.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 600px"
                    className="object-cover"
                    style={{ objectPosition: item.position }}
                  />
                </div>
              </FadeUp>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
