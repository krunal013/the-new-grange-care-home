'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'

export default function AboutHero() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.fadeUp', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden min-h-screen  flex flex-col items-center justify-center bg-linear-to-b from-white to-[#f5ebff]"
    >

      {/* CONTENT */}
      <div className="relative z-10 max-w-3xl text-center px-5">

        {/* HEADING */}
        <h1 className="fadeUp  text-4xl md:text-6xl xl:text-6xl font-semibold leading-[1.2] text-[#1a1a1a]">
         Dementia care 
        </h1>

        <h1 className="fadeUp text-4xl md:text-6xl font-semibold leading-[1.2] text-[#1a1a1a]">
          <span className="text-[#7c3aed]"></span>that feels like home.
        </h1>

        {/* <h1 className="fadeUp text-md md:text-lg lg:text-3xl xl:text-5xl font-semibold leading-[1.2] text-[#1a1a1a] mb-5">
          <span className="text-[#7c3aed]">Home</span>.
        </h1> */}

        {/* DESCRIPTION */}
        <p className="fadeUp text-[14px]  md:text-[16px] text-[#555] leading-[1.8] max-w-md mx-auto mt-4">
          Specialist residential dementia care in Worthing, supporting comfort,
          dignity, independence, and meaningful everyday moments.
        </p>

        {/* CTA */}
        <button className=" mt-5 font-semibold cursor-pointer hover:rotate-2 px-7 py-3 rounded-full bg-black text-white text-[13px] sm:text-[14px] hover:opacity-90 transition">
          Arrange a Visit
        </button>
      </div>

      {/* MOBILE / TABLET IMAGE (like your reference) */}
      <div className="lg:hidden mt-12 w-[85%] max-w-[500px] relative">
        <div className="relative w-full h-[280px] md:h-[400px]">
          <Image
            src="/assets/images/about/Topright.webp"
            alt="Residents enjoying together"
            fill
            loading="eager"
            className="object-contain"
          />
        </div>
      </div>

      {/* DESKTOP FLOATING IMAGES */}
      <div className="hidden lg:block">
        
        {/* LEFT TOP */}
        <div className="absolute left-[5%] top-[12%] w-[280px]">
          <Image src="/assets/images/about/TopLeft.webp" alt="left top" width={280} height={160} />
        </div>

        {/* LEFT BOTTOM */}
        <div className="absolute left-[8%] bottom-[12%] w-[350px]">
          <Image src="/assets/images/about/Bottomleft.webp" alt="bottom left" width={350} height={180} />
        </div>

        {/* RIGHT TOP */}
        <div className="absolute right-[6%] top-[14%] w-[290px]">
          <Image src="/assets/images/about/Topright.webp" loading="eager" alt="top right" width={290} height={160} />
        </div>

        {/* RIGHT BOTTOM */}
        <div className="absolute right-[8%] bottom-[10%] w-[340px]">
          <Image src="/assets/images/about/Bottomright.webp" alt="right botttom" width={340} height={180} />
        </div>

      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="w-full h-[80px]"
        >
          <path
            d="M0,40 C150,80 300,0 450,40 C600,80 750,0 900,40 C1050,80 1200,0 1200,40 L1200,80 L0,80 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  )
}
