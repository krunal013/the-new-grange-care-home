"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";

import Room from "../../../public/assets/IMG/INT/Room.webp";
import Exterior from "../../../public/assets/IMG/EXT/Garden.webp"
import Dining from "../../../public/assets/IMG/INT/Dining.webp";
import Activity from "../../../public/assets/IMG/PEOPLE/Dance4.webp";

const sections = [
  {
    title: ["A Garden to ", "Enjoy", " Together"],
    desc: "Our large, secluded and secure rear garden is a peaceful place for fresh air, sunshine and precious time with family.",
    img: Exterior,
    features: [
      {
        title: "Enclosed rear garden",
        desc: "Fully enclosed and private, so residents can wander and relax outdoors safely while you enjoy the time together.",
      },
      {
        title: "Large decking area",
        desc: "A generous decking area with garden tables, chairs and parasols for shade on sunny afternoons.",
      },
      {
        title: "Our Beach House & bus stop",
        desc: "Residents helped decorate our very own Beach House, and helped build and paint the garden bus stop, a familiar place to sit and reminisce.",
      },
      {
        title: "BBQs & celebrations",
        desc: "Summer BBQs, garden parties and birthday celebrations bring residents, families and staff together.",
      },
    ],
  },

  {
    title: ["A Room That ", "Feels", " Like Theirs"],
    desc: "Comfortable bedrooms, some with double occupancy, and welcoming lounges designed to feel familiar, safe and homely.",
    img: Room,
    features: [
      {
        title: "Personalised bedrooms",
        desc: "Each room is furnished with a bed, wardrobe, armchair and drawers, and families are encouraged to bring photos and treasured belongings.",
      },
      {
        title: "Spacious lounges",
        desc: "A spacious main lounge for company and entertainment, and a quiet lounge for calm moments and family visits.",
      },
      {
        title: "Easy to find their way",
        desc: "Different coloured bedroom doors and personalised nameplates help residents recognise their own room.",
      },
      {
        title: "Little comforts",
        desc: "An in-house hair salon, a Hydration Station for refreshments and a resident call bell system in every room.",
      },
    ],
  },

  {
    title: ["Home-Cooked ", "Meals", " & Good Company"],
    desc: "Mealtimes are a highlight of the day here, with fresh food cooked on site by Barry, our chef since 2010.",
    img: Dining,
    features: [
      {
        title: "Fresh home-cooked meals",
        desc: "Four meals a day: breakfast, lunch, supper and evening tea with sandwiches, all freshly prepared in our own kitchen.",
      },
      {
        title: "Daily meal choices",
        desc: "Two choices at every sitting and regularly changing menus, with snacks and drinks available throughout the day.",
      },
      {
        title: "Every diet catered for",
        desc: "Vegetarian, gluten-free, diabetic, low-fat, low-sodium and other special diets are all lovingly catered for.",
      },
      {
        title: "Dining together",
        desc: "Residents can eat in our spacious dining room, the lounge or their own room, though many enjoy the company of sharing a table.",
      },
    ],
  },

  {
    title: ["Days Filled With ", "Joy", " & Purpose"],
    desc: "Nirali Patel, our Activities Coordinator, and the team bring a varied weekly programme that keeps residents engaged, smiling and connected.",
    img: Activity,
    features: [
      {
        title: "Daily engagement",
        desc: "Ballroom dancing, weekly drumming, arts and crafts, flower arranging and visiting entertainers fill the week with something to look forward to.",
      },
      {
        title: "Social connections",
        desc: "Garden parties, BBQs and birthday celebrations, with families always warmly invited to join in.",
      },
      {
        title: "TNG On Tour",
        desc: "Our own minibus takes residents and carers on days out to Amberley Museum, Swanbourne Lake, Shoreham Airport and Brighton.",
      },
      {
        title: "Reminiscence therapy",
        desc: "Our dedicated reminiscence room is filled with familiar objects that spark happy memories and lovely conversations.",
      },
    ],
  },
];

const DURATION = 2300;

// Hook: returns a ref and whether the element is visible
const useFadeUp = (threshold = 0.15) => {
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

const FeatureSlider = ({ features }) => {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const activate = useCallback((idx) => {
    setAnimating(false);
    setActive(idx);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimating(true));
    });
  }, []);

  const scheduleNext = useCallback(
    (fromIdx) => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        activate((fromIdx + 1) % features.length);
      }, DURATION + 520);
    },
    [features.length, activate]
  );

  useEffect(() => {
    activate(0);
  }, [features]);

  useEffect(() => {
    scheduleNext(active);
    return () => clearTimeout(timerRef.current);
  }, [active, scheduleNext]);

  const handleClick = (idx) => {
    if (idx === active) return;
    clearTimeout(timerRef.current);
    activate(idx);
  };

  return (
    <div
      className="flex flex-col mt-auto pt-6"
      style={{ contain: "layout" }}   // ← prevents scroll jitter
    >
      {features.map((item, index) => {
        const isActive = active === index;
        return (
          <div
            key={index}
            className="flex items-stretch gap-3 cursor-pointer group "
            onClick={() => handleClick(index)}
            onTouchEnd={(e) => {          // ← stop touch from bubbling to scroll
              e.stopPropagation();
              handleClick(index);
            }}
          >
            {/* Progress line */}
            <div className="relative w-[2px] flex-shrink-0 bg-gray-200 rounded-full overflow-hidden self-stretch">
              {isActive && (
                <div
                  className="absolute top-0 left-0 w-full bg-[#7132CA] rounded-full"
                  style={{
                    height: animating ? "100%" : "0%",
                    transition: animating
                      ? `height ${DURATION}ms linear`
                      : "none",
                  }}
                />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-4 pt-1">
              <p
                className={`text-[15px] leading-snug transition-colors duration-300 ${
                  isActive
                    ? "text-gray-900 font-medium"
                    : "text-gray-400 font-normal group-hover:text-gray-500"
                }`}
              >
                {item.title}
              </p>

              {/* Description — grid trick: 0fr ↔ 1fr, no reflow outside this element */}
              <div
                style={{
                  display: "grid",
                  gridTemplateRows: isActive ? "1fr" : "0fr",
                  transition: "grid-template-rows 350ms ease",
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <p
                    className="text-[13px] text-gray-500 leading-relaxed"
                    style={{
                      marginTop: isActive ? "6px" : "0px",
                      opacity: isActive ? 1 : 0,
                      transition: "opacity 300ms ease, margin-top 300ms ease",
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Wrapper that applies the fade-up reveal with an optional delay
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

const LifeSection = () => {
  return (
    <section className="py-10 lg:py-24 bg-linear-to-b from-[#fafaf7] via-white to-[#fafaf7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-0">

        <FadeUp className="max-w-2xl mb-24">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Life at <span className="text-purple-600">The New Grange</span>
          </h2>
          <p className="text-gray-600 text-lg">
            A glimpse into the everyday moments, comforts and friendships that make The New Grange feel like home for your loved one.
          </p>
        </FadeUp>

        <div className="space-y-32">
          {sections.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
              style={{ minHeight: "460px" }}
            >
              {/* IMAGE */}
              <FadeUp
                delay={index % 2 === 0 ? 0 : 100}
                className={`relative w-full h-[200px] lg:h-[460px] rounded-2xl overflow-hidden ${
                  index % 2 === 0
                    ? "rotate-[-0.5deg]"
                    : "rotate-[0.5deg] md:order-2"
                }`}
              >
                <Image
                  src={item.img} sizes="(max-width: 1023px) 100vw, 620px"
                  alt={item.title.join("")}
                  fill
                  className="object-cover"
                />
              </FadeUp>

              {/* CONTENT */}
              <FadeUp
                delay={index % 2 === 0 ? 100 : 0}
                className={`flex flex-col justify-between ${
                  index % 2 !== 0 ? "md:order-1" : ""
                }`}
              >
                {/* Top: heading + description */}
                <div>
                  <h3 className="text-3xl md:text-4xl font-normal text-gray-900 mb-4 leading-snug">
                    {item.title[0]}
                    <em className="text-[#7132CA]">{item.title[1]}</em>
                    {item.title[2]}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-md">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom: feature list */}
                <FeatureSlider features={item.features} />
              </FadeUp>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifeSection;
