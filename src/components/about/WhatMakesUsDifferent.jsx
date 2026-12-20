"use client";
import React from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Home01Icon,
  Shield01Icon,
  UserGroupIcon,
  HeartAddIcon,
} from "@hugeicons/core-free-icons";

import One from "../../../public/assets/IMG/PEOPLE/Caretaker_with_resident.webp";
import Two from "../../../public/assets/IMG/PEOPLE/Resident_Guesture.webp";
import Three from "../../../public/assets/IMG/INT/Lobby.webp";
import Four from "../../../public/assets/IMG/PEOPLE/Care_Taker_Group.webp";
import Link from "next/link";

function WhatMakesUsDifferent() {
const cards = [
  {
    title: "A Team Who Stay",
    desc: "Many of our team have been here since 2010, so residents enjoy the comfort of familiar faces who truly know them.",
    img: One,
    icon: Home01Icon,
  },
  {
    title: "Award-Winning Dementia Care",
    desc: "Our multi-award-winning care is built around dignity, patience and each person's own story, routines and needs.",
    img: Two,
    icon: HeartAddIcon,
  },
  {
    title: "Designed Around Dementia",
    desc: "Coloured bedroom doors, personal nameplates, a reminiscence room and a secure garden help residents feel confident and at home.",
    img: Three,
    icon: Shield01Icon,
  },
  {
    title: "Family Partnerships",
    desc: "Visit often, stay for a meal and join our garden parties. We keep you involved and informed every step of the way.",
    img: Four,
    icon: UserGroupIcon,
  },
];

  return (
    <section className="w-full py-10 lg:py-20 px-6 md:px-12 lg:px-20 bg-purple-50">
      <div className="max-w-6xl mx-auto">

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-30">
          {cards.map((card, i) => (
            <div key={i} className="relative">
              
              {/* IMAGE */}
              <div className="rounded-3xl overflow-hidden">
                <Image
                  src={card.img} sizes="(max-width: 767px) 100vw, 520px"
                  alt={card.title}
                  className="w-full h-[280px] object-cover"
                />
              </div>

              {/* CONTENT CARD (RIGHT SHIFTED + SMALLER WIDTH) */}
              <div className="relative bg-white rounded-r-3xl rounded-b-3xl shadow-md px-6 pt-12 pb-6 w-[88%] mr-auto -mt-20">
                
                {/* ICON (BETWEEN IMAGE & CARD) */}
                <div className="absolute -top-7 left-6">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100 shadow-sm">
                    <HugeiconsIcon
                      icon={card.icon}
                      size={24}
                      className="text-purple-600"
                    />
                  </div>
                </div>

                {/* TEXT */}
                <h3 className="text-2xl font-semibold text-gray-900">
                  {card.title}
                </h3>

                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                  {card.desc}
                </p>

                {/* LINK */}
                <Link href="/our-care" className="mt-5 text-purple-600 font-medium text-sm flex items-center gap-2 group">
                  View Service
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatMakesUsDifferent;
