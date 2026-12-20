"use client";
import React from "react";
import { motion } from "framer-motion";

const careData = [
  {
    title: "Who We Support",
    desc: "We offer 24-hour residential care for people aged 65 and over who are living with dementia, and are registered to accommodate up to 58 residents. We do not provide nursing care, and work with external healthcare professionals when it is needed.",
    icon: "🧠",
  },
  {
    title: "Our Approach",
    desc: "Familiar routines, reminiscence, meaningful activities and a calm, homely setting help your loved one feel secure, engaged and truly themselves.",
    icon: "🏡",
  },
  {
    title: "Peace of Mind",
    desc: "You can rest easy knowing your loved one is cared for day and night by a team who have worked together for years and treat residents like their own family.",
    icon: "💜",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function CareCards() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <div className="mb-10 lg:mb-14 max-w-2xl">
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#7c3aed]">
            Dementia Care
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2d1b4e] mt-3">
            Specialist Support, Personalised Care
          </h2>
        </div>

        {/* CARDS */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {careData.map((card, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group bg-white/70 backdrop-blur-md border shadow-inner border-gray-300/40 rounded-2xl lg:rounded-[28px] p-6 sm:p-7 lg:p-8 hover:shadow-xl transition-all duration-300"
            >
              {/* ICON */}
              <div className="text-3xl mb-4">{card.icon}</div>

              {/* TITLE */}
              <h3 className="text-lg md:text-2xl font-semibold text-[#2d1b4e] leading-snug">
                {card.title}
              </h3>

              {/* DESC */}
              <p className="text-[#5b4b7a] text-sm md:text-base mt-3 leading-relaxed">
                {card.desc}
              </p>

              {/* CTA */}
              {/* <div className="mt-6">
                <span className="text-sm font-medium text-[#7c3aed] flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More →
                </span>
              </div> */}

              {/* HOVER GLOW */}
              <div className="absolute inset-0 rounded-2xl lg:rounded-[28px] opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none bg-gradient-to-br from-purple-100/40 to-transparent"></div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default CareCards;
