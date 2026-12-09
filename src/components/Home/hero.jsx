import React from "react";
import Image from "next/image";
// import HeroImg from "../../../public/assets/IMG/PEOPLE/Dance.webp";
import Flawor from "../../../public/assets/images/Home/DemantiaFlower.png";
import { InLoveIcon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";

const Hero = () => {
  return (
    <section className="mx-3 md:mx-5 lg:mx-5 rounded-[25px] md:rounded-[30px] lg:rounded-[35px] bg-linear-to-b from-[#8332ca] to-[#5f228e] overflow-hidden relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:min-h-screen">
        {/* LEFT — Content */}
        <div className="flex flex-col justify-center px-5 py-10 sm:px-8 md:px-12 lg:px-20 lg:py-20 order-1 md:order-1 z-10">
          <p className="text-purple-200 italic font-semibold text-sm sm:text-base md:text-lg lg:text-lg mb-3">
            Welcome to The New Grange
          </p>

          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-3">
            A Place Where  <br /> Care Feels Like <div className="flex items-center gap-3"> Home <HugeiconsIcon className="rotate-10" size={50} icon={InLoveIcon} /></div>  
          </h1>

          <p className="text-purple-200 text-sm sm:text-base md:text-md lg:text-md leading-relaxed max-w-md mb-6">
            Choosing the right care home is one of the most important decisions
            you'll make - we’re here to support you every step of the way.
          </p>

          {/* Trust Signals */}
          <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 text-xs sm:text-sm md:text-sm text-purple-100 mb-8">
            <span className="bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
              ⭐ Rated Good by CQC
            </span>
            <span className="bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
              24/7 Professional Care
            </span>
            <span className="bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
              📍 Located in London
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 md:gap-4">
            <button className="bg-white text-[#7132CA] px-5 sm:px-6 lg:px-7 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm shadow-md hover:bg-opacity-90 transition">
              Book a Visit
            </button>

            <button className="border border-white text-white px-5 sm:px-6 lg:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-xs sm:text-sm hover:bg-white hover:text-[#7132CA] transition">
              Call Us
            </button>
          </div>
          {/* FLOATING ENQUIRY CARD */}
          {/* ENQUIRY CARD — BOTTOM STICK */}
          
        </div>
        

        {/* RIGHT — Image */}
        <div className="relative order-1 md:order-2 flex items-end justify-center pt-6 md:pt-0 order-2 md:order-2">
          {/* Flower */}
          <div className="absolute bottom-[65%] left-3 sm:left-4 md:bottom-[70%] md:left-[-20px] lg:bottom-[70%] lg:left-[-50px] w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 z-10">
            <Image
              src={Flawor}
              alt="Decorative Flower"
              fill
              className="object-contain opacity-80"
            />
          </div>

          {/* Subtle Shape */}
          <div className="absolute bottom-[60%] left-0 w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 opacity-20 z-0">
            <div className="w-full h-full bg-white rounded-full blur-2xl"></div>
          </div>

          {/* Image Container */}
          <div
            className="
                relative 
                rounded-[30px] md:rounded-t-[40px] lg:rounded-t-[50px]
                w-[90%] md:w-[85%] lg:w-[90%]
                z-10 overflow-hidden
                h-[320px] sm:h-[420px] md:h-[500px] lg:h-[70vh] xl:h-[85vh]">
            <Image
              src="/assets/IMG/PEOPLE/Dance.webp"
              alt="Care home resident"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
