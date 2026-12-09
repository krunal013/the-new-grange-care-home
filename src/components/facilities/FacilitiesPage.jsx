"use client";

import { useEffect, useRef, useState } from "react";
import FacilityCarousel from "@/ui/FacilityCarousel";
import DiningMenu from "./DiningMenu";

// Hook: returns true once the element has entered the viewport
function useFadeUp(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el); // fire once
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// Wrapper: fades + slides up on scroll into view
// delay: Tailwind delay class string e.g. "delay-100"
function FadeUp({ children, delay = "", className = "" }) {
  const { ref, visible } = useFadeUp();

  return (
    <div
      ref={ref}
      className={[
        "transition-all duration-700 ease-out",
        delay,
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

export default function FacilitiesPage() {

const homeData = [
  {
    img: "/assets/IMG/INT/Room.webp",
    title: "Comfortable Bedroom",
    subtitle: "Private and relaxing",
    quote: "A warm and peaceful space to feel at home.",
  },

  {
    img: "/assets/IMG/INT/Dining.webp",
    title: "Welcoming Dining Room",
    subtitle: "Bright and sociable",
    quote: "A comfortable setting for shared mealtimes.",
  },

  {
    img: "/assets/IMG/INT/Room2.webp",
    title: "Bright Bedroom",
    subtitle: "Warm and comfortable",
    quote: "A welcoming room designed for restful moments.",
  },

  {
    img: "/assets/IMG/INT/Lounge.webp",
    title: "Homely Bedroom",
    subtitle: "Comfort with character",
    quote: "A familiar and peaceful place to unwind.",
  },

  {
    img: "/assets/IMG/INT/Bathroom.webp",
    title: "Accessible Bathroom",
    subtitle: "Comfort and safety",
    quote: "Thoughtfully designed for everyday comfort and independence.",
  },

  {
    img: "/assets/IMG/INT/Props.webp",
    title: "Colourful Artwork",
    subtitle: "Creative touches",
    quote: "Bright artwork adds personality and character to the home.",
  },

  {
    img: "/assets/IMG/INT/BooksPotrait.webp",
    title: "Cosy Bedroom Details",
    subtitle: "Personal touches",
    quote: "Familiar comforts for quiet moments of relaxation.",
  },

  {
    img: "/assets/IMG/INT/Hall_activity.webp",
    title: "Personal Artwork",
    subtitle: "Character throughout",
    quote: "Thoughtful details that make the home feel personal.",
  },

  {
    img: "/assets/IMG/INT/HairSaloon.webp",
    title: "On-Site Hair Salon",
    subtitle: "A little pampering",
    quote: "Enjoy salon treatments without leaving the comfort of home.",
  },

  {
    img: "/assets/IMG/INT/Room3.webp",
    title: "Comfortable Bedroom",
    subtitle: "Bright and welcoming",
    quote: "A homely space filled with warmth and natural light.",
  },

  {
    img: "/assets/IMG/INT/Lounge2.webp",
    title: "Bright Bedroom",
    subtitle: "Light and peaceful",
    quote: "A calm and comfortable space for everyday living.",
  },
];

const gardenData = [
  {
    img: "/assets/IMG/EXT/Droe_shot_far.webp",
    title: "Aerial Garden View",
    subtitle: "Peaceful surroundings",
    quote: "A beautiful view of The New Grange and its grounds.",
  },

  {
    img: "/assets/IMG/EXT/Garden.webp",
    title: "Accessible Garden",
    subtitle: "Safe outdoor spaces",
    quote: "Thoughtfully designed paths and seating for enjoying the outdoors.",
  },

  {
    img: "/assets/IMG/EXT/DroneShot.webp",
    title: "Aerial View",
    subtitle: "The New Grange grounds",
    quote: "A peaceful view of the home surrounded by greenery.",
  },

  {
    img: "/assets/IMG/EXT/Garden2.webp",
    title: "The New Grange",
    subtitle: "A welcoming home",
    quote: "A warm and inviting first impression of our care home.",
  },

  {
    img: "/assets/IMG/EXT/Tables_Garden.webp",
    title: "Garden Courtyard",
    subtitle: "Beautifully landscaped",
    quote: "Well-kept gardens and welcoming pathways to enjoy throughout the day.",
  },

  {
    img: "/assets/IMG/EXT/Beech_house_Tent.webp",
    title: "Outdoor Terrace",
    subtitle: "Space to socialise",
    quote: "A colourful outdoor space for fresh air, relaxation and conversation.",
  },

  {
    img: "/assets/IMG/EXT/Home.webp",
    title: "The New Grange Exterior",
    subtitle: "A place to call home",
    quote: "A familiar and welcoming setting from the moment you arrive.",
  },

  {
    img: "/assets/IMG/EXT/Tent_Far.webp",
    title: "Garden Seating",
    subtitle: "Enjoy the outdoors",
    quote: "A comfortable space to sit back, relax and enjoy the fresh air.",
  },

  {
    img: "/assets/IMG/EXT/Home2.webp",
    title: "Welcoming Grounds",
    subtitle: "Green and peaceful",
    quote: "Beautiful outdoor surroundings created for peaceful everyday moments.",
  },
];

const activitiesData = [
  {
    img: "/assets/IMG/PEOPLE/Resident_Guesture.webp",
    title: "Moments That Matter",
    subtitle: "Compassion in every interaction",
    quote: "It’s the little moments of connection that make each day special.",
  },
  {
    img: "/assets/IMG/PEOPLE/C_W_R.webp",
    title: "Spending Time Together",
    subtitle: "Friendship and conversation",
    quote: "Good company makes every moment brighter.",
  },

  {
    img: "/assets/IMG/PEOPLE/C1.webp",
    title: "Reading & Relaxing",
    subtitle: "Quiet moments to enjoy",
    quote: "A little time to read, relax and enjoy the moment.",
  },

  {
    img: "/assets/IMG/PEOPLE/C2.webp",
    title: "Reading Together",
    subtitle: "Sharing quiet moments",
    quote: "Familiar books and peaceful moments bring comfort.",
  },

  {
    img: "/assets/IMG/PEOPLE/Caretaker_with_resident.webp",
    title: "One-to-One Support",
    subtitle: "Personal care and attention",
    quote: "Thoughtful support tailored to every individual.",
  },

  {
    img: "/assets/IMG/PEOPLE/Dance3.webp",
    title: "Community Together",
    subtitle: "Shared moments outdoors",
    quote: "Enjoying fresh air, friendship and time together.",
  },


  {
    img: "/assets/IMG/PEOPLE/C3.webp",
    title: "Personal Care",
    subtitle: "Gentle everyday support",
    quote: "Respectful, reassuring care when it matters most.",
  },
];

const diningData = [
  {
    img: "/assets/IMG/FOOD/Food1.webp",
    title: "Welcoming Dining Room",
    subtitle: "Comfortable and inviting",
    quote: "A warm setting for enjoyable shared meals.",
  },

  // {
  //   img: "/assets/IMG/FOOD/Food2.webp",
  //   title: "Freshly Prepared Meals",
  //   subtitle: "Prepared with care",
  //   quote: "Nutritious meals prepared with care for every resident.",
  // },

  {
    img: "/assets/IMG/FOOD/Food3.webp",
    title: "Bright Dining Space",
    subtitle: "Light and welcoming",
    quote: "A bright space to enjoy meals and time together.",
  },
];




  return (
    <main className="bg-white">
      {/* Hero banner — staggered fade-up on each text element */}
      <div className="bg-purple-50 py-12 sm:py-16 lg:py-5 px-4 sm:px-6 lg:px-10 rounded-2xl lg:rounded-[35px] mb-10 mx-4 sm:mx-6 lg:mx-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:justify-between gap-6 lg:gap-10">
          {/* LEFT */}
          {/* LEFT */}
          <div>
            <FadeUp>
              <span className="text-sm font-semibold tracking-[0.2em] uppercase text-[#7c3aed]">
                Life at The New Grange
              </span>
            </FadeUp>

            <FadeUp delay="delay-150">
              <h2 className="text-4xl md:text-3xl lg:text-4xl lg:text-[56px] font-semibold text-[#2d1b4e] mt-4 leading-snug">
                A home that feels <br />
                <span className="italic text-[#7c3aed] block sm:inline">
                  familiar & safe
                </span>
              </h2>
            </FadeUp>
          </div>

          {/* RIGHT */}
          <FadeUp delay="delay-300">
            <p className="text-[#5b4b7a] lg:mt-10 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl lg:pt-10">
              From 48 personalised bedrooms and cosy lounges to our reminiscence
              room, hair salon and secure garden, every corner of The New Grange
              is designed to help your loved one feel relaxed, confident and
              truly at home.
            </p>
          </FadeUp>
        </div>
      </div>

      {/* Each carousel section fades up as it scrolls into view */}
      <FadeUp>
        <FacilityCarousel
          title="The Home"
          desc="Personalised bedrooms, a spacious main lounge, a quiet lounge for family visits, a Hydration Station and our own hair salon."
          data={homeData}
        />
      </FadeUp>

      <FadeUp>
        <FacilityCarousel
          title="Outdoor Surroundings"
          desc="A large, secluded and secure rear garden with decking, parasols and flowers, perfect for sunny afternoons, BBQs and family visits."
          data={gardenData}
        />
      </FadeUp>

      <FadeUp>
        <FacilityCarousel
          title="Life & Activities"
          desc="Crafts, music, reminiscence, birthday celebrations and TNG On Tour days out that bring joy, connection and purpose to every week."
          data={activitiesData}
        />
      </FadeUp>

      <FadeUp>
        <section className="pb-16 lg:pb-24">
          <FacilityCarousel
            title="Meals & Dining"
            desc="Four fresh, home-cooked meals a day from Barry, our chef since 2010, served with good company in our spacious dining room."
            data={diningData}
          />

          <DiningMenu />
        </section>
      </FadeUp>
    </main>
  );
}
