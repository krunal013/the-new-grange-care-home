"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import data from "@/components/Data/testimonials.json";
import { PencilEdit02Icon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";
import { TiStarFullOutline } from "react-icons/ti";
import { MdReviews } from "react-icons/md";
import Link from "next/link";
import { CAREHOME_SUBMIT_URL } from "@/lib/site";


function Testimonial() {

const [selectedReview, setSelectedReview] = useState(null);
const [isHovering, setIsHovering] = useState(false);

useEffect(() => {
  if (selectedReview) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }

  return () => {
    document.body.style.overflow = "";
  };
}, [selectedReview]);
  return (
    <section className="w-full bg-white py-10 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Source Tag */}
      <div className="mb-6">
        <span className="inline-block text-xs text-purple-700 font-medium bg-purple-100 px-4 py-1 rounded-full">
          What Families Say About The New Grange
        </span>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-5">
        <div>
          <h2 className="text-4xl md:text-5xl font-semibold leading-tight text-[#1a1a1a]">
            Trusted by Families <br />
            <span className="text-purple-600">Across Worthing and West Sussex</span>
          </h2>

          {/* Stats */}
          <div className="mt-5 flex flex-col gap-4">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 text-sm">
              <div className="flex items-center gap-2 bg-white border border-purple-100 px-4 py-2 rounded-full shadow-inner">
                <span className="text-yellow-500 text-base">
                  <TiStarFullOutline />
                </span>
                <span className="text-[#1a1a1a] font-medium">
                  Review Score :{" "}
                  <span className="text-purple-600 font-semibold">
                    9.0 / 10
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2 bg-white border border-purple-100 px-4 py-2 rounded-full shadow-inner">
                <span>
                  <MdReviews />
                </span>
                <span className="text-[#1a1a1a] font-medium">
                  89 reviews <span className="text-gray-500">(overall)</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <Link
          className="hidden md:block"
          href={CAREHOME_SUBMIT_URL}
        >
          <button className="bg-purple-600 text-white cursor-pointer active:scale-95 flex gap-2 items-center px-5 py-3 rounded-full text-xl font-medium hover:bg-purple-700 transition-all duration-300">
            Write a Review <HugeiconsIcon icon={PencilEdit02Icon} />
          </button>
        </Link>
      </div>

      {/* Slider */}
      <div className="relative overflow-hidden group">
       <div
  style={{
    display: "flex",
    gap: "24px",
    width: "fit-content",
    animationPlayState: selectedReview || isHovering ? "paused" : "running",
  }}
  className="animate-scroll-left"
  id="testimonial-track"
>
          {[...data, ...data].map((item, index) => (
           <div
  key={index}
  style={{ minWidth: "320px", width: "320px" }}
  className="md:!min-w-[400px] md:!w-[400px] bg-white rounded-2xl p-7 border border-purple-100 flex flex-col h-[420px] flex-shrink-0"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onTouchStart={() => setIsHovering(true)}
              onTouchEnd={() => setIsHovering(false)}
            >
              {/* Top */}
              <div className="flex flex-col h-full">
  {/* Top */}
  <div>
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-purple-200 text-purple-800 flex items-center justify-center text-xl font-semibold">
          {item.name.charAt(0)}
        </div>

        <div>
          <h4 className="text-base font-semibold text-[#1a1a1a]">
            {item.name}
          </h4>
          <p className="text-sm text-gray-500">
            {item.relation}
          </p>
        </div>
      </div>
    </div>
  </div>

  <div className="flex-1 overflow-hidden">
  <p className="text-[16px] md:text-[17px] text-[#2d2d2d] leading-7 line-clamp-5">
    "{item.review}"
  </p>

  {item.review.length > 180 && (
    <button
      onClick={() => setSelectedReview(item)}
      className="mt-3 text-purple-600 hover:text-purple-700 font-medium text-sm transition-colors"
    >
      Read Full Review →
    </button>
  )}
</div>

  {/* Bottom */}
  <div className="flex items-center justify-between pt-6 mt-6 border-t border-purple-50">
    <div className="flex gap-1 text-yellow-400 text-base">
      {"★".repeat(item.rating)}
    </div>

    <span className="text-sm text-gray-400">
      {item.date}
    </span>
  </div>
</div>

              {/* Bottom */}
              
            </div>
          ))}
        </div>

        {/* Right Fade */}
        <div className="pointer-events-none absolute top-0 right-0 h-full w-32 bg-linear-to-l from-[#ffffff] opacity-0 md:opacity-100 to-transparent z-10"></div>
      </div>
      <Link
        className="block md:hidden pt-5"
        href={CAREHOME_SUBMIT_URL}
      >
        <button className="bg-purple-600 text-white cursor-pointer active:scale-95 w-full flex mx-auto gap-2 items-center justify-center px-5 py-3 rounded-full text-xl font-medium hover:bg-purple-700 transition-all duration-300">
          Write a Review <HugeiconsIcon icon={PencilEdit02Icon} />
        </button>
      </Link>

      <style jsx>{`
       
      `}</style>

{selectedReview &&
  createPortal(
    <>
      <div
        className="fixed inset-0 z-[99999] bg-black/50 backdrop-blur-sm animate-fadeIn"
        onClick={() => setSelectedReview(null)}
      />

      {/* Desktop Modal */}
      <div className="hidden md:flex fixed inset-0 z-[100000] items-center justify-center p-6 pointer-events-none">
        <div
          onClick={(e) => e.stopPropagation()}
          className="pointer-events-auto bg-white w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[32px] shadow-[0_25px_80px_rgba(0,0,0,0.25)] p-8 animate-modalIn"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">
                {selectedReview.name}
              </h3>

              <p className="text-gray-500">
                {selectedReview.relation}
              </p>
            </div>

            <button
              onClick={() => setSelectedReview(null)}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xl transition-all"
            >
              ×
            </button>
          </div>

          <div className="flex gap-1 text-yellow-400 text-lg mb-5">
            {"★".repeat(selectedReview.rating)}
          </div>

          <p className="text-gray-700 leading-8 text-[17px]">
            "{selectedReview.review}"
          </p>

          <div className="mt-6 pt-4 border-t text-sm text-gray-400">
            {selectedReview.date}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet */}
      <div className="md:hidden fixed inset-0 z-[100000] flex items-end">
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full rounded-t-[32px] max-h-[85vh] overflow-y-auto px-5 pt-3 pb-8 shadow-2xl animate-sheetUp"
        >
          <div className="w-14 h-1.5 bg-gray-300 rounded-full mx-auto mb-5" />

          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {selectedReview.name}
              </h3>

              <p className="text-sm text-gray-500">
                {selectedReview.relation}
              </p>
            </div>

            <button
              onClick={() => setSelectedReview(null)}
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
            >
              ×
            </button>
          </div>

          <div className="flex gap-1 text-yellow-400 text-base mt-4 mb-5">
            {"★".repeat(selectedReview.rating)}
          </div>

          <p className="text-gray-700 leading-8">
            "{selectedReview.review}"
          </p>

          <div className="mt-6 pt-4 border-t text-sm text-gray-400">
            {selectedReview.date}
          </div>
        </div>
      </div>
    </>,
    document.body
  )}
<style jsx>{`
  @keyframes scroll-left {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(calc(-50% - 12px));
    }
  }

  .animate-scroll-left {
    animation: scroll-left 130s linear infinite;
  }
`}</style>

<style jsx global>{`
  @keyframes modalIn {
    from {
      opacity: 0;
      transform: scale(0.95) translateY(20px);
    }
    to {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }

  @keyframes sheetUp {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .animate-modalIn {
    animation: modalIn 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .animate-sheetUp {
    animation: sheetUp 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .animate-fadeIn {
    animation: fadeIn 0.25s ease;
  }
`}</style>
    </section>
  );
}



export default Testimonial;
