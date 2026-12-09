// ui/Preloader.jsx

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "../../public/assets/images/Brand/Loadingbutterfly.png"; // change path

export default function Preloader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setHide(true);

      setTimeout(() => {
        document.body.style.overflow = "auto";
      }, 1200);
    }, 2600);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className={`
        fixed inset-0 z-[999999]
        overflow-hidden
        bg-white
        flex items-center justify-center
        transition-opacity duration-700 ease-in-out
        ${hide ? "opacity-0 pointer-events-none" : "opacity-100"}
      `}
    >
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="loader-gradient loader-gradient-1" />
        <div className="loader-gradient loader-gradient-2" />
        <div className="loader-gradient loader-gradient-3" />
      </div>

      {/* Soft noise texture */}
      <div className="absolute inset-0 bg-noise opacity-[0.03]" />

      {/* White transition reveal */}
      {/* White overlay reveal */}
<div
  className={`
    absolute inset-0 bg-white/85 backdrop-blur-[2px]
    transition-transform duration-[1600ms]
    ease-[cubic-bezier(0.77,0,0.175,1)]
    ${hide ? "-translate-y-full" : "translate-y-0"}
  `}
/>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative">
          <div className="absolute inset-0 bg-[#d4b2ff] blur-3xl opacity-30 scale-[1.8]" />

          <Image
            src={Logo}
            alt="The New Grange"
            priority
            className="relative w-[120px] md:w-[160px] animate-loaderFloat"/>
        </div>

        {/* Minimal loading dots */}
        <div className="mt-8 flex gap-2">
          <span className="loader-dot animation-delay-0"></span>
          <span className="loader-dot animation-delay-200"></span>
          <span className="loader-dot animation-delay-400"></span>
        </div>
      </div>
    </div>
  );
}