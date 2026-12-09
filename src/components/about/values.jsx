'use client'
import { useEffect, useRef, useState } from 'react'
import {
  HouseHeartFreeIcons,
  InLoveFreeIcons,
  ShieldUserFreeIcons,
  UserSharingFreeIcons
} from '@hugeicons/core-free-icons/index'
import { HugeiconsIcon } from '@hugeicons/react'
import Image from 'next/image'
import flowerwbutterfly from "../../../public/assets/images/about/flowerwbutterfly.png"

const useFadeUp = (threshold = 0.12) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, visible]
}

const FadeUp = ({ children, delay = 0, className = '' }) => {
  const [ref, visible] = useFadeUp(0.12)

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(28px)',
        transition: `opacity 0.65s ease, transform 0.65s ease`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export default function ValuesSection() {
const values = [
  {
    icon: InLoveFreeIcons,
    title: "Person-Centred Care",
    desc: "Your loved one is so much more than a diagnosis. We take time to learn their story, routines and preferences, and shape their care around them.",
  },
  {
    icon: HouseHeartFreeIcons,
    title: "Compassion",
    desc: "Patience and kindness guide every moment, from helping someone get ready for the day to sitting with them when they need reassurance.",
  },
  {
    icon: ShieldUserFreeIcons,
    title: "Safety & Reassurance",
    desc: "A secure home, 24-hour care and digital care records with real-time alerts mean your loved one is safe, day and night.",
  },
  {
    icon: UserSharingFreeIcons,
    title: "Family Partnerships",
    desc: "You are part of our family too. Stay for a meal, join our celebrations and talk to us anytime. We will always keep you informed.",
  },
]

  return (
    <section className="relative bg-linear-to-b from-white to-[#F5F1FB] pb-20 lg:py-28 overflow-hidden">
      {/* Decorative Flower + Butterfly */}
      <div className="absolute right-[-20px] top-[200px] -translate-y-1/2 pointer-events-none opacity-5 lg:opacity-60">
        <Image
          src={flowerwbutterfly}
          alt="Decorative Flower and Butterfly"
          width={400}
          height={400}
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <FadeUp className="max-w-2xl mb-16">
          <h2 className="text-[38px] md:text-[44px] text-[#2d1b4e] font-semibold mb-4">
            Our <span className='italic'>Values</span>
          </h2>
          <p className="text-[#5b4b7a] text-[15px] md:text-[16px] leading-[1.8]">
  At The New Grange, excellence in dementia care starts with a simple belief: every resident deserves to be treated the way we would want our own family to be treated.
</p>
          <div className="w-12 h-px bg-[#7c3aed]/40 mt-6"></div>
        </FadeUp>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-20 gap-x-16">
          {values.map((item, i) => {
            const Icon = item.icon
            return (
              <FadeUp key={i} delay={i * 80}>
                <div className="group flex flex-col max-w-md">
                  {/* Icon + Title */}
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full">
                      <HugeiconsIcon
                        icon={Icon}
                        size={70}
                        strokeWidth={1.5}
                        className="text-[#7c3aed]"
                      />
                    </div>
                    <h3 className="text-[24px] text-[#2d1b4e]">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-[15px] text-[#6b5a8e] leading-[1.8] pl-16">
                    {item.desc}
                  </p>
                </div>
              </FadeUp>
            )
          })}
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
