"use client";
import React from "react";
import Image from "next/image";
import Approach from "../../../public/assets/images/ExtraImages/Resident_Dancing.webp";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ShieldCheckIcon,
  HeartAddIcon,
  UserGroupIcon,
  FileCheckIcon,
} from "@hugeicons/core-free-icons";
import { FolderCheckIcon, ShieldUserIcon, UserMultiple02Icon } from "@hugeicons/core-free-icons/index";

function CareApproach() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

        {/* LEFT SIDE */}
        <div>

          {/* LABEL */}
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#7c3aed]">
            Our Approach
          </span>

          {/* HEADING */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1f1235] mt-3 leading-snug">
            Knowing the Person, Not Just the Diagnosis
          </h2>

          {/* DESC */}
          <p className="text-[#5b4b7a] mt-4 text-sm sm:text-base leading-relaxed max-w-lg">
              At The New Grange, great dementia care begins with understanding who your loved one has always been: their memories, routines, likes and little quirks. That understanding shapes everything we do, so they feel safe, respected and at home.
          </p>

          {/* IMAGE + BG SHAPE */}
          <div className="relative mt-10">

            {/* PURPLE SHAPE */}
            <div className="absolute -bottom-6 -left-6 w-[80%] h-[80%] bg-purple-100 rounded-2xl lg:rounded-[30px] z-0"></div>

            {/* IMAGE */}
            <div className="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] rounded-2xl lg:rounded-[30px] overflow-hidden z-10">
              <Image
                src={Approach}
                alt="A carer and a resident dancing together at The New Grange"
                fill
                sizes="(max-width: 1023px) 100vw, 600px"
                className="object-cover object-[50%_18%]"
              />
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
       <div className="flex flex-col gap-5 justify-end lg:mt-30">

  {/* CARD 1 */}
  <div className="flex gap-4 bg-white border-4 border-purple-50 rounded-2xl p-5 sm:p-6  hover:shadow-md transition">
    
    {/* ICON */}
    <div className="min-w-[44px] h-[44px] flex items-center justify-center rounded-full bg-purple-100">
      <HugeiconsIcon icon={FolderCheckIcon} size={20} className="text-[#7c3aed]" />
    </div>

    {/* CONTENT */}
    <div>
      <h4 className="text-base sm:text-lg font-semibold text-[#1f1235]">
        Person-Centred Care
      </h4>
      <p className="text-sm text-[#5b4b7a] mt-1 leading-relaxed">
        Each care plan is built around your loved one's history, preferences and routines, and reviewed regularly as their needs change.
      </p>
    </div>
  </div>

  {/* CARD 2 */}
  <div className="flex gap-4 bg-white border-4 border-purple-50 rounded-2xl p-5 sm:p-6  hover:shadow-md transition">
    
    <div className="min-w-[44px] h-[44px] flex items-center justify-center rounded-full bg-purple-100">
      <HugeiconsIcon icon={ShieldUserIcon} size={20} className="text-[#7c3aed]" />
    </div>

    <div>
      <h4 className="text-base sm:text-lg font-semibold text-[#1f1235]">
        Safe & Familiar Environment
      </h4>
      <p className="text-sm text-[#5b4b7a] mt-1 leading-relaxed">
        Coloured bedroom doors, personal nameplates, a reminiscence room and a secure garden help residents find their way and feel at ease.
      </p>
    </div>
  </div>

  {/* CARD 3 */}
  <div className="flex gap-4 bg-white border-4 border-purple-50 rounded-2xl p-5 sm:p-6  hover:shadow-md transition">
    
    <div className="min-w-[44px] h-[44px] flex items-center justify-center rounded-full bg-purple-100">
      <HugeiconsIcon icon={UserMultiple02Icon} size={20} className="text-[#7c3aed]" />
    </div>

    <div>
      <h4 className="text-base sm:text-lg font-semibold text-[#1f1235]">
       A Long-Serving Team
      </h4>
      <p className="text-sm text-[#5b4b7a] mt-1 leading-relaxed">
        Many of our team have been here since 2010, offering 24-hour care with the consistency and familiarity that people living with dementia need.
      </p>
    </div>
  </div>

  {/* NEW CARD 4 */}
  <div className="flex gap-4 bg-white border-4 border-purple-50 rounded-2xl p-5 sm:p-6  hover:shadow-md transition">
    
    <div className="min-w-[44px] h-[44px] flex items-center justify-center rounded-full bg-purple-100">
      <HugeiconsIcon icon={HeartAddIcon} size={20} className="text-[#7c3aed]" />
    </div>

    <div>
      <h4 className="text-base sm:text-lg font-semibold text-[#1f1235]">
        Family Involvement
      </h4>
      <p className="text-sm text-[#5b4b7a] mt-1 leading-relaxed">
        Visit whenever you can, stay for a meal and join our celebrations. We keep you informed and involved every step of the way.
      </p>
    </div>
  </div>

</div>

      </div>
    </section>
  );
}

export default CareApproach;
