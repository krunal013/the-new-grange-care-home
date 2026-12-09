'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import HatfieldHaven from "../../../public/assets/images/otherhomes/HH.webp"
import Hatley from "../../../public/assets/images/otherhomes/Hatley.webp"
import Langley from "../../../public/assets/images/otherhomes/Langleyhouse.webp"
import BeechHouse from "../../../public/assets/images/otherhomes/beechhouse.webp"

const careHomes = [
{
  id: 1,
  name: "Hatfield Haven",
  subtitle: "Dementia Care Home",
  description:
    "Hatfield Haven provides specialist residential dementia care in a welcoming, supportive environment. With dedicated staff and person-centred care, residents enjoy a comfortable lifestyle enriched by meaningful activities and a warm community spirit.",
  location: "Hatfield Heath, Bishop's Stortford, Essex",
  phone: "+44 1279 730043",
  website: "https://www.hatfieldhaven-dementiacarehome.co.uk/",
  mapsQuery: "Hatfield Haven Dementia Care Home Hatfield Heath Bishop's Stortford Essex",
  image: HatfieldHaven,
  tag: "Care Home",
},
  {
  id: 2,
  name: "Hatley Court Haven",
  subtitle: "Dementia Care Home",
  description:
    "Hatley Court Haven is a specialist dementia care home in Waterbeach, Cambridge, offering personalised support in a safe and welcoming environment. Residents enjoy comfortable accommodation, engaging activities, nutritious meals, and compassionate care tailored to their individual needs.",
  location: "Waterbeach, Cambridge",
  phone: "+44 1223 863414",
  website: "https://www.hatleycourthaven-dementiacarehome.co.uk/",
  mapsQuery: "Hatley Court Haven Waterbeach Cambridge",
  image: Hatley,
  tag: "51 Rooms",
},
  {
    id: 3,
    name: "Langley Haven",
    subtitle: "Dementia Care Home",
    description:
      "Langley Haven is a dedicated dementia care home offering a secure, homely environment where residents are treated with dignity and respect. The team provides personalised care tailored to each resident's unique needs and preferences.",
    location: "Langley, Berkshire",
    phone: "",
    website: "https://www.langleyhaven-dementiacarehome.co.uk/",
    mapsQuery: "Langley Haven Dementia Care Home Langley Berkshire",
    image: Langley,
    tag: "Personalised Care",
  },
  {
    id: 4,
    name: "Beech House",
    subtitle: "Dementia Care Home",
    description:
      "Beech House is a specialist residential dementia care home in Binfield, near Bracknell, offering a warm and homely environment with an enclosed rear garden, home-cooked meals and a caring team who support every resident with dignity.",
    location: "Binfield, Bracknell, Berkshire",
    phone: "+44 1344 451949",
    website: "https://www.beechhouse-dementiacarehome.co.uk/",
    mapsQuery: "Beech House Dementia Care Home London Road Binfield Bracknell",
    image: BeechHouse,
    tag: "Specialist Dementia Care",
  },
]

// ── Icons ────────────────────────────────────────────────────────────────────

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function DirectionsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  )
}

// ── Card ─────────────────────────────────────────────────────────────────────

function CareHomeCard({ home, index }) {
  const [hovered, setHovered] = useState(false)
  const isEven = index % 2 === 0

  const handleDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(home.mapsQuery)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleWebsite = () => {
    window.open(home.website, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className={[
        'care-home-card',
        'flex bg-white rounded-[20px] overflow-hidden border border-[#ede9f8]',
        'transition-all duration-[350ms] ease-in-out min-h-[320px]',
        isEven ? 'flex-row' : 'flex-row-reverse',
        hovered
          ? 'shadow-[0_20px_60px_rgba(109,40,217,0.15)] -translate-y-[5px]'
          : 'shadow-[0_4px_28px_rgba(109,40,217,0.08)] translate-y-0',
      ].join(' ')}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Image Side ── */}
      <div className="relative w-[48%] min-w-[42%] overflow-hidden shrink-0">
        <Image
          src={home.image}
          alt={home.name}
          fill
          className={[
            'object-cover transition-transform duration-[550ms] ease-in-out',
            hovered ? 'scale-[1.06]' : 'scale-100',
          ].join(' ')}
          sizes="(max-width: 768px) 100vw, 48vw"
        />

        {/* Floating pill tag */}
        <div
          className={[
            'absolute top-4 px-[14px] py-[5px]',
            'bg-white/[0.93] backdrop-blur-[10px]',
            'rounded-[30px] border border-[rgba(124,58,237,0.18)]',
            'text-[11px] font-bold text-[#7c3aed] tracking-[0.05em]',
            isEven ? 'left-4' : 'right-4',
          ].join(' ')}
        >
          {home.tag}
        </div>
      </div>

      {/* ── Content Side ── */}
      <div className="flex-1 px-11 py-10 flex flex-col justify-center">
        {/* Haven group badge */}
        <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#a78bfa] mb-[10px]">
          Haven Care Management Group
        </p>

        {/* Home name */}
        <h3 className="text-[clamp(22px,2.4vw,30px)] font-bold text-[#2e1065] leading-[1.2] m-0 mb-[3px]">
          {home.name}
        </h3>

        {/* Subtitle */}
        <p className="text-[13px] font-normal text-[#a89bc2] mt-0 mb-[18px] tracking-[0.02em]">
          {home.subtitle}
        </p>

        {/* Accent divider */}
        <div className="w-[42px] h-[2.5px] bg-gradient-to-r from-[#7c3aed] to-[#c4b5fd] rounded mb-[18px]" />

        {/* Description */}
        <p className="text-[14px] leading-[1.8] text-[#5b4e72] font-normal mt-0 mb-5">
          {home.description}
        </p>

        {/* Location */}
        <div className="flex items-center gap-[6px] text-[#9d87c0] text-[13px] font-medium mb-7">
          <MapPinIcon />
          {home.location}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 flex-wrap">
          {/* Outline — Get Directions */}
          <button
            onClick={handleDirections}
            className={[
              'inline-flex items-center gap-[7px] px-[22px] py-[11px]',
              'rounded-full border-[1.5px] border-[#7c3aed]',
              'bg-transparent text-[#7c3aed]',
              'text-[13px] font-semibold tracking-[0.02em] cursor-pointer',
              'transition-colors duration-200',
              'hover:bg-[#7c3aed] hover:text-white',
            ].join(' ')}
          >
            <DirectionsIcon />
            Get Directions
          </button>

          {/* Filled — Visit Website */}
          <button
            onClick={handleWebsite}
            className={[
              'inline-flex items-center gap-[7px] px-[22px] py-[11px]',
              'rounded-full border-none',
              'bg-gradient-to-br from-[#7c3aed] to-[#a855f7] text-white',
              'text-[13px] font-semibold tracking-[0.02em] cursor-pointer',
              'transition-all duration-200',
              'hover:-translate-y-px hover:shadow-[0_4px_16px_rgba(124,58,237,0.38)]',
              'active:scale-95',
            ].join(' ')}
          >
            <ExternalLinkIcon />
            Visit Website
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

function CareHomeList() {
  const sectionRef = useRef(null)
  const headerRef  = useRef(null)
  const cardRefs   = useRef([])

  useEffect(() => {
    let ctx

    const initGsap = async () => {
      const { gsap }          = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        gsap.fromTo(
          headerRef.current,
          { autoAlpha: 0, y: 36 },
          { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }
        )

       cardRefs.current.forEach((card) => {
  if (!card) return

  gsap.set(card, { autoAlpha: 1, y: 0 })

  gsap.fromTo(
    card,
    {
      autoAlpha: 0,
      y: 50,
    },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    }
  )
})
      }, sectionRef)
    }

    initGsap()
    return () => ctx?.revert()
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Lato:wght@300;400;500;600;700&display=swap');

        .gsap-header,
        .gsap-card {
          visibility: visible;
          opacity: 1;
        }

        @media (max-width: 768px) {
          .care-home-card {
            flex-direction: column !important;
          }
          .care-home-card > div:first-child {
            width: 100% !important;
            min-width: 100% !important;
            height: 240px;
            position: relative;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="bg-linear-to-br from-[#faf8ff] to-white pt-24 lg:pt-44  min-h-screen"
      >
        {/* Header */}
        <div
          ref={headerRef}
          className="gsap-header text-left md:text-center mb-16 px-5"
        >
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#a78bfa] mb-[14px]">
            Haven Care Management Group
          </p>
          <h2 className="text-[clamp(30px,4.5vw,52px)] font-bold text-[#2e1065] leading-[1.2] mb-[18px]">
            Our Other Care Homes
          </h2>
          <p className="text-base text-[#7e6a9f]  mx-auto leading-[1.7] font-normal">
            The New Grange is proud to be part of Haven Care Home Management, a long-established,
            privately run group of five care homes across the south of England, each sharing the same heart for dementia care.
          </p>
        </div>

        {/* Cards wrapper */}
        <div className="px-5 md:px-0 flex flex-col gap-9 max-w-7xl w-full mx-auto">
          {careHomes.map((home, index) => (
            <div
              key={home.id}
              ref={el => { cardRefs.current[index] = el }}
              className="gsap-card"
            >
              <CareHomeCard home={home} index={index} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default CareHomeList
