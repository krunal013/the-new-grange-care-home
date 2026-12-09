"use client";
import React from "react";
import Image from "next/image";
import Heroprop1 from "../../../public/assets/images/Home/HP1.png";
import Heroprop2 from "../../../public/assets/images/Home/HP2.png";
import Flowero from "../../../public/assets/images/Home/FlowerOpo.png";
import Flower from "../../../public/assets/images/Home/flowerprop.png";

function NewHero() {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-[#F3EEFF] to-[#cfbeff] overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-10">
      {/* DESKTOP BLOBS */}
      <div className="hidden md:block absolute left-6 bottom-10 w-[200px] lg:w-[280px] z-10">
        <Image src={Heroprop1} alt="Care" className="w-full h-auto" />
      </div>

      <div className="hidden md:block absolute right-6 bottom-10 w-[200px] lg:w-[280px] z-10">
        <Image src={Heroprop2} alt="Care" className="w-full h-auto" />
      </div>

      {/* MOBILE SINGLE BLOB */}
      <div className="block md:hidden absolute bottom-0 left-1/2 -translate-x-1/2 w-[240px] opacity-90 z-0">
        <Image src={Heroprop1} alt="Care" className="w-full h-auto" />
      </div>

      {/* FLOATING ELEMENTS */}
      <Image
        src={Flowero}
        alt="flower"
        className="absolute top-30 right-4 w-16 md:w-36 -rotate-45 opacity-30"
      />
      <Image
        src={Flower}
        alt="flower"
        className="absolute top-30 left-4 w-14 md:w-36 rotate-45 opacity-80"
      />

      {/* MAIN CONTENT */}
      <div className="max-w-4xl text-center z-20">
        {/* HEADING */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-800 leading-tight">
          Because <br /> Every Memory <br />
          Deserves a{" "}
          <span className="text-[#6c5fcc] relative inline-block">
            Gentle Care
            <span className="absolute left-0 bottom-[-6px] w-full h-[6px] bg-[#8B7CF6]/40 rounded-full"></span>
          </span>
        </h1>

        {/* SUBTEXT */}
        <p className="mt-5 text-gray-600 text-base sm:text-lg max-w-xl mx-auto px-2">
          Providing safe, nurturing dementia care with dignity, warmth, and
          professional excellence.
        </p>

        {/* FORM WRAPPER */}
        <div className="relative top-15 w-full flex justify-center z-20 mt-10 md:mt-16">
          <div className="w-full max-w-2xl mx-auto md:absolute md:-bottom-12">
            {/* FORM */}
            <div className="bg-white border border-purple-300 rounded-2xl md:rounded-full shadow-xl md:shadow-[0_-10px_40px_rgba(0,0,0,0.08)] p-4 flex flex-col sm:flex-row gap-3 sm:gap-0">
              <input
                type="text"
                placeholder="Name"
                className="flex-1 px-4 py-3 text-base outline-none bg-transparent border-b sm:border-none"
              />

              <input
                type="text"
                placeholder="Phone Number"
                className="flex-1 px-4 py-3 text-base outline-none bg-transparent border-b sm:border-none"
              />

              <button className="bg-[#8B7CF6] text-white px-6 py-3 rounded-xl sm:rounded-full text-base font-medium w-full sm:w-auto hover:opacity-90 transition">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CURVE (DESKTOP ONLY) */}
      <div className="hidden md:block absolute bottom-0 left-0 w-full h-32 bg-[#fafaf7] rounded-t-[60%]" />
    </section>
  );
}

export default NewHero;
