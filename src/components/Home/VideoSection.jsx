import React from "react";
import Image from "next/image";
import Img from "../../../public/assets/images/Home/Support.webp";

const AdviceSection = () => {
  return (
    <section className="relative py-16 md:py-20 lg:py-24  overflow-hidden">
      {/* TOP CONTENT */}
      <div className="max-w-7xl mx-auto px-5 text-left relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight mb-6">
          Supporting You Through Every Step
          <br />
          <span className="text-[#7C3AED]">of the Care Journey</span>
        </h2>

        <div className="flex justify-start items-center gap-4 flex-wrap">
          <button className="whitebgbutton">
            <span class="button_top"> Reach Us </span>
          </button>

          <button className="text-[#7C3AED] font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
            Learn More →
          </button>
        </div>
      </div>

      {/* IMAGE SECTION */}
      <div className="mt-12 md:mt-16 relative max-w-7xl py-10 mx-auto px-5">
        {/* 🔵 TOP RIGHT BLUR */}
        <div className="absolute -top-20 right-0 w-72 h-72 md:w-96 md:h-96 bg-[#7C3AED] opacity-70 blur-[120px] rounded-full z-0"></div>

        {/* 🟣 BOTTOM LEFT BLUR */}
        <div className="absolute -bottom-5 left-0 w-72 h-72 md:w-72 md:h-72 bg-[#5B21B6] opacity-40  blur-[120px] rounded-full z-0"></div>

        {/* IMAGE CARD */}
        <div className="relative z-10 rounded-lg overflow-hidden ">
          <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[520px]">
            <Image
              src={Img}
              alt="Care consultation"
              fill
              className="object-cover"
            />
          </div>

          {/* PLAY BUTTON */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition">
              <div className="w-0 h-0 border-l-[10px] border-l-[#7C3AED] border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent ml-1"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdviceSection;
