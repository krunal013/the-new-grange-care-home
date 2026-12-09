"use client";
import { useEffect, useState } from "react";
// import Cookies from "../../../public/assets/images/Cookies.webp";
import Image from "next/image";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [showBar, setShowBar] = useState(false); // controls animation
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");

    const checkDevice = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    if (!consent) {
      setVisible(true);

      // ✅ Desktop → show instantly
      if (window.innerWidth >= 768) {
        setShowBar(true);
      }

      // ✅ Mobile → show after scroll
      else {
        const handleScroll = () => {
          if (window.scrollY > 120) {
            setShowBar(true);
            window.removeEventListener("scroll", handleScroll);
          }
        };

        window.addEventListener("scroll", handleScroll);
      }
    }

    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  const closeBanner = () => {
    setShowBar(false);

    // wait for animation
    setTimeout(() => {
      setVisible(false);
    }, 300);
  };

  const handleAccept = async () => {
    localStorage.setItem("cookie_consent", "accepted");

    try {
      await fetch("/api/cookie-consent", {
        method: "POST",
      });
    } catch (err) {
      console.error("Error saving consent:", err);
    }

    closeBanner();
  };

  const handleDecline = () => {
    localStorage.setItem("cookie_consent", "declined");
    closeBanner();
  };

  if (!visible) return null;

  return (
    <div
      className={`
      fixed left-1/2 -translate-x-1/2 z-50
      w-full md:w-[80%] xl:w-7xl
      transition-all duration-300 ease-in-out
      
      ${
        isMobile
          ? `bottom-0 ${showBar ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`
          : `bottom-4 ${showBar ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`
      }
    `}
    >
      <div
        className="
        bg-white/85 backdrop-blur-md shadow-xl
        rounded-t-4xl
        md:rounded-[23px]
        px-4 md:px-6 py-5
        flex flex-col md:flex-row
        items-center md:items-center
        justify-between
        gap-4
        text-center md:text-left
      "
      >
        {/* IMAGE (TOP CENTER ON MOBILE) */}
        <div className="flex flex-row items-center md:flex-row md:items-center gap-3 w-full md:w-auto">
          <Image
            src="/assets/images/Cookies.webp"
            alt="cookies"
            width={60}
            height={60}
            className="object-contain mx-auto md:mx-0 invert"
          />

          {/* TEXT */}
          <div className="text-left">
            <h3 className="font-semibold text-black text-lg md:text-lg">
              We use cookies
            </h3>
            <p className="text-xs md:text-sm text-gray-900">
              They help the site run faster and more conveniently for you.
            </p>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-row md:flex-row font-semibold items-center gap-3 w-full md:w-auto">
          <button
            onClick={handleDecline}
            className="text-gray-800 border border-black/60 px-5 py-2 rounded-full text-sm w-full md:w-auto cursor-pointer active:scale-95 transition-all duration-300"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="bg-linear-to-b from-purple-600 to-purple-700 text-white px-5 py-2 rounded-full text-sm hover:bg-green-600  w-full md:w-auto cursor-pointer active:scale-95 transition-all duration-300"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
