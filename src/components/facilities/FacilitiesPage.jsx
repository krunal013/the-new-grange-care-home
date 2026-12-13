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
    img: "/assets/IMG/INT/Room5.webp",
    title: "Bay Window Bedroom",
    subtitle: "Sunshine and space",
    quote: "A sofa in the bay window, just right for a cup of tea with a visitor.",
  },
  {
    img: "/assets/IMG/INT/Dining.webp",
    title: "Our Dining Room",
    subtitle: "Tables laid and ready",
    quote: "Fresh flowers on the table and good company on every side.",
  },
  {
    img: "/assets/IMG/INT/Room2.webp",
    title: "A Room Full of Memories",
    subtitle: "Family photos on the wall",
    quote: "Pictures, ornaments and a favourite chair make a room your own.",
  },
  {
    img: "/assets/IMG/INT/Lounge.webp",
    title: "Our Quiet Lounge",
    subtitle: "Calm and comfortable",
    quote: "Somewhere to slow down, read the paper or catch up with family.",
  },
  {
    img: "/assets/IMG/INT/Bathroom.webp",
    title: "Assisted Bathroom",
    subtitle: "Bath seat, hand-held shower and grab rails",
    quote: "A relaxing soak, with a helping hand whenever it is needed.",
  },
  {
    img: "/assets/IMG/INT/HairSaloon.webp",
    title: "Our Hairdressing Salon",
    subtitle: "A wash, a set and a good chat",
    quote: "Our salon is right here in the home, so there is no need to travel.",
  },
  {
    img: "/assets/IMG/INT/Props.webp",
    title: "Our Hairdressing Salon",
    subtitle: "Salon products",
    quote: "Everything needed for a relaxing salon visit.",
  },
  {
    img: "/assets/IMG/INT/BooksPotrait.webp",
    title: "Our Reminiscence Room",
    subtitle: "A dedicated quiet space",
    quote: "A place to spend time reminiscing and enjoying familiar objects.",
  },
  {
    img: "/assets/IMG/INT/Hall_activity.webp",
    title: "Ballroom Dancing Activity",
    subtitle: "Music, movement and company",
    quote: "Residents come together to enjoy dancing and entertainment.",
  },
  {
    img: "/assets/IMG/INT/Room6.webp",
    title: "A Cosy Corner",
    subtitle: "Room for treasured belongings",
    quote: "A cosy room, ready to be filled with favourite things from home.",
  },
  {
    img: "/assets/IMG/INT/Lounge2.webp",
    title: "Our Middle Lounge",
    subtitle: "Red armchairs and bunting",
    quote: "Pull up an armchair by the window and settle in.",
  },
];

const gardenData = [
    {
    img: "/assets/IMG/EXT/Home.webp",
    title: "The New Grange",
    subtitle: "Our front door",
    quote: "Look out for the purple sign, then come on in and say hello.",
  },
  {
    img: "/assets/IMG/EXT/Garden2.webp",
    title: "Our Garden",
    subtitle: "Large and secure",
    quote: "A large, secure garden for fresh air, time with loved ones and outdoor activities.",
  },
  {
    img: "/assets/IMG/EXT/Tent_Far.webp",
    title: "The New Grange Beach House",
    subtitle: "Decorated with our residents",
    quote: "Our very own Beach House brings a little of the seaside to The New Grange.",
  },
  {
    img: "/assets/IMG/EXT/Beech_house_Tent.webp",
    title: "Inside Our Beach House",
    subtitle: "A personal place to relax",
    quote: "Residents helped decorate this special space, making it personal and welcoming.",
  },
  {
    img: "/assets/IMG/EXT/Bus_Stop.webp",
    title: "Our Garden Bus Stop",
    subtitle: "Built and painted with our residents",
    quote: "A familiar place to sit and reminisce.",
  },
  {
    img: "/assets/IMG/EXT/Tables_Garden.webp",
    title: "Decking Area",
    subtitle: "Seating for sunny days",
    quote: "Plenty of room to sit together and enjoy the garden.",
  },
  {
    img: "/assets/IMG/EXT/Garden.webp",
    title: "Garden Path and Seating",
    subtitle: "Easy to enjoy",
    quote: "A level path and plenty of places to stop, sit and chat.",
  },
  {
    img: "/assets/IMG/EXT/DroneShot.webp",
    title: "The New Grange from Above",
    subtitle: "Homefield Road, Worthing",
    quote: "A view of our home and its surroundings.",
  },
  {
    img: "/assets/IMG/EXT/Droe_shot_far.webp",
    title: "Our Neighbourhood",
    subtitle: "In the heart of Worthing",
    quote: "Close to the seafront and the main hospital.",
  },
];

const activitiesData = [
  {
    img: "/assets/IMG/PEOPLE/Dance2.webp",
    title: "Ballroom Dancing",
    subtitle: "Residents take to the floor",
    quote: "Visiting dancers come to the home, and everyone is invited to join in.",
  },
  {
    img: "/assets/images/ExtraImages/R_P_W_sticks.webp",
    position: "50% 38%", // keeps faces in view
    title: "Weekly Drumming",
    subtitle: "Rhythm, movement and laughter",
    quote: "Pick up the sticks and join in, right from your armchair.",
  },
  {
    img: "/assets/images/ExtraImages/Dance_with_redidents.webp",
    position: "50% 85%", // keeps faces in view
    title: "Visiting Entertainers",
    subtitle: "Live music in our active lounge",
    quote: "When Elvis is in the building, everyone gets up to dance.",
  },
  {
    img: "/assets/images/ExtraImages/R_In_Bus.webp",
    title: "TNG On Tour",
    subtitle: "Outings on our own minibus",
    quote: "Seatbelts on, smiles ready: off for a day out together.",
  },
  {
    img: "/assets/images/ExtraImages/Resident_with_Dogs.webp",
    position: "50% 25%", // keeps faces in view
    title: "Pet Therapy",
    subtitle: "Four-legged visitors",
    quote: "A gentle stroke and a wagging tail brighten any day.",
  },
  {
    img: "/assets/images/ExtraImages/R_P_Games.webp",
    position: "50% 20%", // keeps faces in view
    title: "Games & Puzzles",
    subtitle: "Good company, active minds",
    quote: "Working on a puzzle together, one piece at a time.",
  },
  {
    img: "/assets/images/ExtraImages/Resident_Dancing.webp",
    position: "50% 20%", // keeps faces in view
    title: "Sharing a Dance",
    subtitle: "Residents and carers",
    quote: "A favourite song is all the invitation we need.",
  },
  {
    img: "/assets/IMG/PEOPLE/Dance5.webp",
    title: "Moments of Joy",
    subtitle: "Dancing from the comfort of a chair",
    quote: "Everyone can take part in their own way.",
  },
  {
    img: "/assets/IMG/PEOPLE/Caretaker_with_resident.webp",
    title: "Walking Side by Side",
    subtitle: "A hand to hold",
    quote: "A stroll, a chat and a laugh with someone who knows you well.",
  },
];

const diningData = [
  {
    img: "/assets/IMG/INT/Dining4.webp",
    title: "A Table for Everyone",
    subtitle: "Sunny yellow chairs and flowers",
    quote: "Sit with friends, take your time and enjoy your meal.",
  },

  // {
  //   img: "/assets/IMG/FOOD/Food2.webp",
  //   title: "Freshly Prepared Meals",
  //   subtitle: "Prepared with care",
  //   quote: "Nutritious meals prepared with care for every resident.",
  // },

  {
    img: "/assets/IMG/INT/Dining.webp",
    title: "Ready for Lunch",
    subtitle: "Napkins folded, places set",
    quote: "Families are welcome to pull up a chair and join us.",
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
                Our home, inside and out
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
          desc="Personalised bedrooms, an active lounge for activities and entertainment, a quiet lounge, our Reminiscence Room, a Hydration Station and our own hair salon."
          data={homeData}
        />
      </FadeUp>

      <FadeUp>
        <FacilityCarousel
          title="Outdoor Surroundings"
          desc="A large, secure garden with a decking area, our own Beach House and a garden bus stop that residents helped to build and paint."
          data={gardenData}
        />
      </FadeUp>

      <FadeUp>
        <FacilityCarousel
          title="Life & Activities"
          desc="Ballroom dancing, weekly drumming, visiting entertainers, arts and crafts, flower arranging, celebrations and outings that bring joy, connection and purpose to every week."
          data={activitiesData}
        />
      </FadeUp>

      <FadeUp>
        <section className="pb-16 lg:pb-24">
          <FacilityCarousel
            title="Food & Mealtimes"
            desc="Four fresh, home-cooked meals a day from Barry, our chef since 2010, served with good company in our spacious dining room."
            data={diningData}
          />

          <DiningMenu />
        </section>
      </FadeUp>
    </main>
  );
}
