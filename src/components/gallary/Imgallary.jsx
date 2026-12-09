"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// === DATA ===
const images = [
  // === INTERIOR ===
  { src: "/assets/IMG/INT/Bathroom.webp", category: "Interior", quote: "A clean and accessible bathroom designed with comfort and safety in mind" },
  { src: "/assets/IMG/INT/Bedroom_Door.webp", category: "Interior", quote: "Personalised bedroom doors to help residents feel at home" },
  { src: "/assets/IMG/INT/BeechHouseTent.webp", category: "Interior", quote: "A colourful space for celebrations and events" },
  { src: "/assets/IMG/INT/BooksPotrait.webp", category: "Interior", quote: "A cosy corner filled with books and familiar touches" },
  { src: "/assets/IMG/INT/Dining.webp", category: "Interior", quote: "A bright dining space where residents can enjoy meals together" },
  { src: "/assets/IMG/INT/Dining2.webp", category: "Interior", quote: "A spacious dining area designed for relaxed meals" },
  { src: "/assets/IMG/INT/Dining3.webp", category: "Interior", quote: "A welcoming dining room prepared for mealtimes" },
  { src: "/assets/IMG/INT/Dining4.webp", category: "Interior", quote: "Tables set for enjoyable shared meals" },
  { src: "/assets/IMG/INT/Diningzoomed.webp", category: "Interior", quote: "Thoughtfully laid tables in our dining room" },
  { src: "/assets/IMG/INT/HairSaloon.webp", category: "Interior", quote: "Our in-house hair salon for a little pampering" },
  { src: "/assets/IMG/INT/Hall_activity.webp", category: "Interior", quote: "A bright hall for activities and gatherings" },
  { src: "/assets/IMG/INT/Lobby.webp", category: "Interior", quote: "A bright and welcoming entrance lobby" },
  { src: "/assets/IMG/INT/Lounge.webp", category: "Interior", quote: "A comfortable lounge for relaxing together" },
  { src: "/assets/IMG/INT/Lounge2.webp", category: "Interior", quote: "A cosy lounge with a warm, homely feel" },
  { src: "/assets/IMG/INT/Lounge3.webp", category: "Interior", quote: "A peaceful lounge for quiet moments" },
  { src: "/assets/IMG/INT/Props.webp", category: "Interior", quote: "Familiar objects and colourful touches around the home" },
  { src: "/assets/IMG/INT/Room.webp", category: "Interior", quote: "A bright and welcoming bedroom with a warm, homely feel" },
  { src: "/assets/IMG/INT/Room2.webp", category: "Interior", quote: "A comfortable bedroom designed with warmth and personality" },
  { src: "/assets/IMG/INT/Room3.webp", category: "Interior", quote: "A peaceful bedroom offering comfort, privacy and natural light" },
  { src: "/assets/IMG/INT/Room4.webp", category: "Interior", quote: "A welcoming bedroom with plenty of natural light" },
  { src: "/assets/IMG/INT/Room5.webp", category: "Interior", quote: "A bright and peaceful bedroom" },
  { src: "/assets/IMG/INT/Room6.webp", category: "Interior", quote: "A cosy bedroom with personal touches" },
  { src: "/assets/IMG/INT/Room7.webp", category: "Interior", quote: "A calm and comfortable bedroom" },
  { src: "/assets/IMG/INT/RoomSofa.webp", category: "Interior", quote: "A bedroom with a comfortable seating area" },
  { src: "/assets/IMG/INT/Room_chairs.webp", category: "Interior", quote: "Comfortable seating for visits with family" },
  { src: "/assets/IMG/INT/Saloon.webp", category: "Interior", quote: "A relaxing salon space for residents" },
  // === FOOD ===
  { src: "/assets/IMG/FOOD/Food1.webp", category: "Food", quote: "Freshly prepared, home-cooked meals" },
  { src: "/assets/IMG/FOOD/Food2.webp", category: "Food", quote: "Nutritious meals prepared with care" },
  { src: "/assets/IMG/FOOD/Food3.webp", category: "Food", quote: "Tasty dishes for every resident to enjoy" },
  { src: "/assets/IMG/FOOD/Food4.webp", category: "Food", quote: "Home-cooked food served with a smile" },
  // === EXTERIOR ===
  { src: "/assets/IMG/EXT/Beech_house_Tent.webp", category: "Exterior", quote: "An outdoor marquee for gatherings and celebrations" },
  { src: "/assets/IMG/EXT/Bus_Stop.webp", category: "Exterior", quote: "A charming garden bus stop full of character" },
  { src: "/assets/IMG/EXT/Bus_Stop_Far.webp", category: "Exterior", quote: "Our garden bus stop set among the grounds" },
  { src: "/assets/IMG/EXT/Droe_shot_far.webp", category: "Exterior", quote: "A beautiful overhead view of the home's grounds" },
  { src: "/assets/IMG/EXT/DroneShot.webp", category: "Exterior", quote: "Aerial views of The New Grange and its surroundings" },
  { src: "/assets/IMG/EXT/Garden.webp", category: "Exterior", quote: "Beautiful gardens with peaceful spaces to enjoy" },
  { src: "/assets/IMG/EXT/Garden2.webp", category: "Exterior", quote: "Well-kept gardens for gentle outdoor strolls" },
  { src: "/assets/IMG/EXT/Home.webp", category: "Exterior", quote: "A welcoming view of The New Grange" },
  { src: "/assets/IMG/EXT/Home2.webp", category: "Exterior", quote: "A charming home with a warm first impression" },
  { src: "/assets/IMG/EXT/Tables_Garden.webp", category: "Exterior", quote: "Garden seating for relaxed outdoor moments" },
  { src: "/assets/IMG/EXT/Tent_Far.webp", category: "Exterior", quote: "Open grounds ready for outdoor events" },
];

const categories = ["All", "Interior", "Exterior", "Food"];

// === Bento layout: repeating 10-tile pattern of mixed sizes (lg = 4 columns) ===
const BENTO = [
  "sm:col-span-2 sm:row-span-2", // big feature
  "",
  "sm:row-span-2", // tall
  "",
  "sm:col-span-2", // wide
  "",
  "sm:row-span-2", // tall
  "sm:col-span-2", // wide
  "",
  "",
];

// === Single image card ===
const ImageCard = React.memo(function ImageCard({ img, index }) {
  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl bg-purple-100 shadow-md ${BENTO[index % BENTO.length]}`}
    >
      <Image
        src={img.src}
        alt={`${img.category} - ${img.quote}`}
        fill
        priority={index < 4}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <figcaption
        className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 via-black/30 to-transparent px-4 pt-10 pb-3 text-lg text-white"
        style={{ fontFamily: "'Caveat', cursive" }}
      >
        {img.quote}
      </figcaption>
    </figure>
  );
});

function Imgallary() {
  const [active, setActive] = useState("All");

  const filteredImages = useMemo(() => {
    if (active === "All") return images;
    return images.filter((img) => img.category === active);
  }, [active]);

  return (
    <div className="px-6 md:px-16 py-10 md:py-16 bg-linear-to-b from-white via-purple-50 to-white min-h-screen overflow-x-hidden">

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-left text-[#3e3e3e] mb-10">
        Moments at The New Grange
      </h1>

      {/* Tabs */}
      <div className="flex flex-wrap justify-start gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-xl text-sm transition-all duration-300 cursor-pointer
              ${
                active === cat
                  ? "bg-linear-to-b from-purple-600 to-purple-400 font-semibold text-white"
                  : "bg-white text-gray-800 font-semibold hover:bg-[#ece7e2]"
              } shadow-inner border border-purple-100`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid: stable rows, items never move between columns */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[260px] sm:auto-rows-[220px] lg:auto-rows-[240px] grid-flow-dense gap-4 md:gap-5 pb-10"
        >
          {filteredImages.map((img, index) => (
            <ImageCard key={img.src} img={img} index={index} />
          ))}
        </motion.div>
      </AnimatePresence>

    </div>
  );
}

export default Imgallary;