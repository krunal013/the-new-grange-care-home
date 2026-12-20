'use client'
import { Fragment, useState, useEffect, useRef } from 'react'
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/site'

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

export default function FAQPage() {
  const [active, setActive] = useState(0)

const faqs = [
  {
    q: "What type of care does The New Grange provide?",
    a: "The New Grange is a residential dementia care home providing 24-hour care for people aged 65 and over who are living with dementia. We are registered to accommodate up to 58 residents. Every resident is supported with patience, dignity and a care plan built around who they are.",
  },
  {
    q: "Do you provide nursing care?",
    a: "No. We provide residential dementia care rather than nursing care. Our team supports residents with daily life and personal care around the clock, and we work with external healthcare professionals when a resident needs medical or nursing support.",
  },
  {
    q: "Can residents personalise their rooms?",
    a: "Yes, and we really encourage it. Each room comes furnished with a bed, wardrobe, armchair, chest of drawers and bedside cabinet, but photographs, ornaments and favourite things from home help your loved one feel settled. Coloured doors and personalised nameplates also help residents find their own room.",
  },
  {
    q: "How do you support residents living with dementia?",
    a: "Our long-serving team gets to know each resident as a person: their history, routines and what brings them comfort. Care plans are person-centred and reviewed regularly, and our reminiscence room, familiar faces and calm surroundings all help residents feel safe and understood.",
  },
  {
    q: "Are family and friends able to visit?",
    a: "Of course. Families are at the heart of life here. You are welcome to spend time in our quiet lounge or the garden, join us for celebrations and BBQs, and even stay for a meal with your loved one.",
  },
  {
    q: "What facilities are available at The New Grange?",
    a: "Alongside their own comfortable bedrooms, residents enjoy a spacious main lounge, a quiet lounge, a large dining room, a Hydration Station, an in-house hair salon, a dedicated reminiscence therapy room, and a large, secure rear garden with decking.",
  },
  {
    q: "What about meals and special diets?",
    a: "Barry, our chef since 2010, cooks four fresh meals a day with two choices at each sitting, plus snacks and drinks throughout the day. We cater for vegetarian, gluten-free, diabetic, low-fat, low-sodium and other special diets.",
  },
  {
    q: "What activities do residents take part in?",
    a: "Nirali Patel, our Activities Coordinator, and the team bring a varied weekly programme including ballroom dancing, drumming, arts and crafts, flower arranging, exercise, reminiscence sessions, singing and dancing with visiting entertainers, garden parties and BBQs, plus TNG On Tour minibus trips to places like Amberley Museum, Swanbourne Lake and Brighton.",
  },
  {
    q: "What happens when we first get in touch?",
    a: "You can start with an informal conversation, visit the home, arrange an assessment, or discuss funding and admission arrangements. Take it at your own pace. You can call us on 01903 213 693 to talk it through.",
  },
  {
    q: "How can I arrange a visit or check availability?",
    a: "Simply call us on 01903 213 693 or send an enquiry through our website. Availability changes daily, so Emma, Jeron or Tracey will be happy to talk you through current rooms, show you around and answer any questions, with no pressure at all.",
  },
];

  const toggle = (i) => {
    setActive(active === i ? null : i)
  }

  const mid = Math.ceil(faqs.length / 2)
  const leftFaqs = faqs.slice(0, mid)
  const rightFaqs = faqs.slice(mid)

  return (
    <>
   
    <main className="bg-linear-to-b from-white to-[#F5F1FB]">
     

      {/* HERO */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6 text-left">

          <FadeUp>
            <h1 className="font-semibold text-[44px] md:text-[60px] text-[#2d1b4e] leading-[1.2]">
              Frequently Asked
              <br />
              <span className="italic text-[#7c3aed]">Questions</span>
            </h1>
          </FadeUp>

          <FadeUp delay={100}>
            <p className="text-[#5b4b7a] text-[18px] leading-[1.9] mt-6">
              We understand that choosing the right care home comes with many questions. <br />
              Here are some of the most common things families ask us.
            </p>
            <div className="w-44 h-px bg-[#7c3aed]/40 mt-8"></div>
          </FadeUp>

        </div>
      </section>

      {/* FAQ LIST */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-6">

            {/* LEFT COLUMN */}
            <div className="space-y-4">
              {leftFaqs.map((item, i) => {
                const index = i
                const isOpen = active === index

                return (
                  <FadeUp key={index} delay={i * 60}>
                    <FAQItem
                      item={item}
                      isOpen={isOpen}
                      onClick={() => toggle(index)}
                    />
                  </FadeUp>
                )
              })}
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-4">
              {rightFaqs.map((item, i) => {
                const index = i + mid
                const isOpen = active === index

                return (
                  <FadeUp key={index} delay={i * 60}>
                    <FAQItem
                      item={item}
                      isOpen={isOpen}
                      onClick={() => toggle(index)}
                    />
                  </FadeUp>
                )
              })}
            </div>

          </div>

        </div>
      </section>
 <div className="relative bg-white rotate-180 bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="w-full h-[80px]"
        >
          <path
            d="M0,40 C150,80 300,0 450,40 C600,80 750,0 900,40 C1050,80 1200,0 1200,40 L1200,80 L0,80 Z"
            fill="#f5f3fb"
          />
        </svg>
      </div>
    </main> 
    
    </>
  )
}

function FAQItem({ item, isOpen, onClick }) {
  return (
    <>
        <div className="border border-[#ede8f5] rounded-2xl overflow-hidden bg-white/60 backdrop-blur-sm transition-all duration-300">

      {/* QUESTION */}
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left px-6 py-5"
      >
        <span className="font-semibold text-[20px] text-[#2d1b4e] pr-4">
          {item.q}
        </span>

        <span
          className={`text-xl transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>

      {/* ANSWER */}
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-[#5b4b7a] text-[16px] leading-[1.8]">
            {item.a.split(PHONE_DISPLAY).map((part, i) => (
              <Fragment key={i}>
                {i > 0 && (
                  <a href={PHONE_HREF} className="font-medium text-[#7c3aed] underline">
                    {PHONE_DISPLAY}
                  </a>
                )}
                {part}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
      
    </div>
   
    </>

  )
}
