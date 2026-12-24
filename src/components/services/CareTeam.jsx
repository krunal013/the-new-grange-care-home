"use client";
import React from "react";
import Image from "next/image";

function CareTeam() {
  return (
    <section className="bg-linear-to-b  from-purple-50 to-white py-12 sm:py-16 lg:py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-16 lg:space-y-24">

        {/* BLOCK 1 */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* CONTENT */}
          <div>
            <span className="text-[11px] tracking-[0.2em] uppercase text-[#7c3aed]">
              Our Team
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2d1b4e] mt-3">
              Familiar Faces Who Truly Care
            </h2>

            <p className="mt-4 text-[#5b4b7a] text-sm sm:text-lg leading-relaxed">
              Our Manager and Deputy Manager have been with The New Grange since 2011, two other team members since 2010, and most of the team since 2015 and 2016. We look after one another as well as the residents, and that steady, family feeling makes a real difference to people living with dementia.
            </p>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <Image
              src="/assets/images/Home/DesignOurCare.png" sizes="(max-width: 600px) 100vw, 500px"
              alt="Care team"
              className="rounded-2xl"
              width={500}
              height={500}
            />


            {/* TEXT BADGE */}
            {/* <div className="absolute bottom-4 left-4 bg-purple-200/90 text-[#2d1b4e] px-4 py-2 rounded-full text-sm font-medium">
              Dignity. Respect. Independence.
            </div> */}
          </div>
        </div>

        {/* BLOCK 2 */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* IMAGE */}
          <div className="relative lg:order-1 order-2">
           <Image
  src="/assets/images/Home/DesignTwo.png" sizes="(max-width: 600px) 100vw, 500px"
  alt="Care team interaction"
  className="rounded-2xl"
  width={500}
  height={500}
/>

            {/* TEXT BADGE */}
            {/* <div className="absolute bottom-4 left-4 bg-yellow-200/90 text-[#2d1b4e] px-4 py-2 rounded-full text-sm font-medium">
              Care That Feels Like Family
            </div> */}
          </div>

          {/* CONTENT */}
          <div className="lg:order-2 order-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2d1b4e]">
              More Time for What Matters
            </h2>

            <p className="mt-4 text-[#5b4b7a] text-sm sm:text-lg leading-relaxed">
              Our digital care-planning system keeps accurate, real-time records, alerts staff automatically and reduces paperwork, which means our carers spend less time writing and more time sitting, chatting, laughing and caring for your loved one.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default CareTeam;
