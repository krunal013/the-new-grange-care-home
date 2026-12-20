"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "../../public/assets/images/Brand/Loadingbutterfly.png";

const SHOW_MS = 800;
const FADE_MS = 500; // matches duration-500 below

export default function Preloader() {
  const [stage, setStage] = useState("show"); // show → fade → gone

  useEffect(() => {
    const fade = setTimeout(() => setStage("fade"), SHOW_MS);
    // Remove it completely: its blurred, moving background is heavy to draw
    // and would otherwise keep running behind the page.
    const gone = setTimeout(() => setStage("gone"), SHOW_MS + FADE_MS);
    return () => {
      clearTimeout(fade);
      clearTimeout(gone);
    };
  }, []);

  if (stage === "gone") return null;

  return (
    <div
      className={`fixed inset-0 z-[999999] flex items-center justify-center overflow-hidden bg-white transition-opacity duration-500 ${
        stage === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="loader-gradient loader-gradient-1" />
        <div className="loader-gradient loader-gradient-2" />
        <div className="loader-gradient loader-gradient-3" />
      </div>
      <div className="absolute inset-0 bg-white/85" />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center">
        <Image
          src={Logo}
          alt="The New Grange"
          priority
          sizes="160px"
          className="relative w-[120px] animate-loaderFloat md:w-[160px]"
        />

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
