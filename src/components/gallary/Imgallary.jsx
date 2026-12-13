"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// === DATA ===
// To add a photo: put the file in public/assets/IMG and add a line with one of the
// categories below. A category with no photos yet is hidden automatically.
// `tall: true` gives a portrait photo a tall tile so faces are not cropped.
const images = [
  // === BEDROOMS ===
  { src: "/assets/IMG/INT/Room5.webp", category: "Bedrooms", quote: "A bright bedroom with space to sit and relax" },
  { src: "/assets/IMG/INT/Room2.webp", category: "Bedrooms", quote: "A comfortable bedroom with personal touches" },
  { src: "/assets/IMG/INT/Room6.webp", category: "Bedrooms", quote: "A cosy bedroom with a favourite armchair" },
  { src: "/assets/IMG/INT/Bedroom_Door.webp", category: "Bedrooms", quote: "Colourful front-door style bedroom doors are easy to recognise" },
  { src: "/assets/IMG/INT/Room7.webp", category: "Bedrooms", quote: "A warm and colourful bedroom" },
  { src: "/assets/IMG/INT/Room4.webp", category: "Bedrooms", quote: "A bedroom filled with natural light" },
  { src: "/assets/IMG/INT/Room.webp", category: "Bedrooms", quote: "Photos and treasured belongings make a room feel like home" },
  { src: "/assets/IMG/INT/RoomSofa.webp", category: "Bedrooms", quote: "A comfortable spot by the window" },
  { src: "/assets/IMG/INT/Room3.webp", category: "Bedrooms", quote: "Space for family photographs and favourite things" },
  { src: "/assets/IMG/INT/Room_chairs.webp", category: "Bedrooms", quote: "Comfortable seating for visits with family" },
  // === OUR HOME ===
  { src: "/assets/IMG/INT/Lounge3.webp", category: "Our Home", quote: "A comfortable lounge for relaxing together" },
  { src: "/assets/IMG/INT/Lounge.webp", category: "Our Home", quote: "Cosy armchairs in our lounge" },
  { src: "/assets/IMG/INT/Lobby.webp", category: "Our Home", quote: "Coloured doors help residents find their way" },
  { src: "/assets/IMG/INT/HairSaloon.webp", category: "Our Home", quote: "A little pampering in our hairdressing salon" },
  { src: "/assets/IMG/INT/Saloon.webp", category: "Our Home", quote: "Our in-house hairdressing salon" },
  { src: "/assets/IMG/INT/Props.webp", category: "Our Home", quote: "Salon products ready for a pampering session" },
  { src: "/assets/IMG/INT/Lounge2.webp", category: "Our Home", quote: "A bright lounge with plenty of seating" },
  { src: "/assets/IMG/INT/Bathroom.webp", category: "Our Home", quote: "An accessible bathroom designed for comfort and safety" },
  { src: "/assets/IMG/PEOPLE/Care_Taker_Group.webp", category: "Our Home", quote: "The New Grange team" },
  // === DINING ===
  { src: "/assets/IMG/INT/Dining4.webp", category: "Dining", quote: "Our bright and welcoming dining room" },
  { src: "/assets/IMG/FOOD/Food1.webp", category: "Dining", quote: "Freshly prepared, home-cooked meals" },
  { src: "/assets/IMG/INT/Diningzoomed.webp", category: "Dining", quote: "Fresh flowers on the table" },
  { src: "/assets/IMG/FOOD/Food3.webp", category: "Dining", quote: "A home-cooked lunch" },
  { src: "/assets/IMG/INT/Dining.webp", category: "Dining", quote: "A spacious dining room for shared mealtimes" },
  { src: "/assets/IMG/INT/Dining2.webp", category: "Dining", quote: "Tables set and ready" },
  { src: "/assets/IMG/FOOD/Food4.webp", category: "Dining", quote: "Served with plenty of vegetables" },
  { src: "/assets/IMG/INT/Dining3.webp", category: "Dining", quote: "A sunny corner of the dining room" },
  { src: "/assets/IMG/FOOD/Food2.webp", category: "Dining", quote: "Cooked fresh in our own kitchen" },
  // === REMINISCENCE ===
  { src: "/assets/IMG/INT/BooksPotrait.webp", category: "Reminiscence", quote: "Familiar objects in our Reminiscence Room" },
  // === ACTIVITIES ===
  { src: "/assets/IMG/PEOPLE/Dance2.webp", category: "Activities", quote: "Ballroom dancing with our visiting dancers" },
  { src: "/assets/images/ExtraImages/R_P_W_sticks.webp", category: "Activities", quote: "Weekly drumming, full of rhythm and laughter", tall: true },
  { src: "/assets/images/ExtraImages/Dance_with_redidents.webp", category: "Activities", quote: "An Elvis tribute gets everyone up and dancing" },
  { src: "/assets/images/ExtraImages/Resident_with_Dogs.webp", category: "Activities", quote: "A visit from a four-legged friend", tall: true },
  { src: "/assets/images/ExtraImages/R_In_Bus.webp", category: "Activities", quote: "Off on a day out in our minibus" },
  { src: "/assets/IMG/PEOPLE/Dance4.webp", category: "Activities", quote: "Enjoying a dance together" },
  { src: "/assets/IMG/PEOPLE/Resident_Guesture.webp", category: "Activities", quote: "A big thumbs up" },
  { src: "/assets/images/ExtraImages/D_W_R_4.webp", category: "Activities", quote: "Sharing a dance and a smile", tall: true },
  { src: "/assets/images/ExtraImages/R_P_Games.webp", category: "Activities", quote: "Solving a puzzle together" },
  { src: "/assets/images/ExtraImages/Resident_enjoy_Drink.webp", category: "Activities", quote: "A cold drink and good company in the garden", tall: true },
  { src: "/assets/IMG/INT/Hall_activity.webp", category: "Activities", quote: "Ballroom dancing in our active lounge" },
  { src: "/assets/IMG/PEOPLE/Dance5.webp", category: "Activities", quote: "Everyone can join in, in their own way" },
  { src: "/assets/images/ExtraImages/R_Doing_activity.webp", category: "Activities", quote: "A helping hand at drumming", tall: true },
  { src: "/assets/images/ExtraImages/Resident_In_Fair.webp", category: "Activities", quote: "All aboard the carousel on a day out" },
  { src: "/assets/images/ExtraImages/Resident_playing_games.webp", category: "Activities", quote: "A quiet game of dominoes", tall: true },
  { src: "/assets/IMG/PEOPLE/C_W_R.webp", category: "Activities", quote: "Friendship and connection" },
  { src: "/assets/IMG/PEOPLE/Dance.webp", category: "Activities", quote: "Taking to the floor" },
  { src: "/assets/images/ExtraImages/D_W_R_2.webp", category: "Activities", quote: "Dancing to live music", tall: true },
  { src: "/assets/images/ExtraImages/R_P_Games_2.webp", category: "Activities", quote: "A kickabout in the garden", tall: true },
  { src: "/assets/IMG/PEOPLE/Dance6.webp", category: "Activities", quote: "Our visiting dancers perform" },
  { src: "/assets/IMG/PEOPLE/Caretaker_with_resident.webp", category: "Activities", quote: "A walk and a laugh together" },
  { src: "/assets/IMG/PEOPLE/Dance3.webp", category: "Activities", quote: "Sharing a moment" },
  { src: "/assets/images/ExtraImages/Resident_Dancing.webp", category: "Activities", quote: "A favourite song and a dance partner", tall: true },
  { src: "/assets/images/ExtraImages/R_W_Dogs.webp", category: "Activities", quote: "Time with our visiting dog", tall: true },
  // === CELEBRATIONS ===
  { src: "/assets/images/ExtraImages/D_W_R_3.webp", category: "Celebrations", quote: "Dancing by the Christmas tree", tall: true },
  // === OUTDOOR SPACES ===
  { src: "/assets/IMG/EXT/Tent_Far.webp", category: "Outdoor Spaces", quote: "Our Beach House, decorated with help from our residents" },
  { src: "/assets/IMG/EXT/Bus_Stop.webp", category: "Outdoor Spaces", quote: "Our garden bus stop, built and painted with our residents" },
  { src: "/assets/IMG/EXT/Garden2.webp", category: "Outdoor Spaces", quote: "Our large, secure garden" },
  { src: "/assets/IMG/EXT/Beech_house_Tent.webp", category: "Outdoor Spaces", quote: "Inside our Beach House" },
  { src: "/assets/IMG/EXT/Tables_Garden.webp", category: "Outdoor Spaces", quote: "The decking area overlooking the garden" },
  { src: "/assets/IMG/EXT/Home.webp", category: "Outdoor Spaces", quote: "The New Grange, Homefield Road" },
  { src: "/assets/IMG/EXT/Garden.webp", category: "Outdoor Spaces", quote: "Garden path and seating" },
  { src: "/assets/IMG/EXT/Bus_Stop_Far.webp", category: "Outdoor Spaces", quote: "The bus stop under the trees" },
  { src: "/assets/IMG/EXT/Home2.webp", category: "Outdoor Spaces", quote: "A warm welcome awaits" },
  { src: "/assets/IMG/EXT/DroneShot.webp", category: "Outdoor Spaces", quote: "The New Grange from above" },
  { src: "/assets/IMG/EXT/Droe_shot_far.webp", category: "Outdoor Spaces", quote: "Our place in Worthing" },
];

const CATEGORY_ORDER = [
  "Bedrooms",
  "Our Home",
  "Dining",
  "Reminiscence",
  "Activities",
  "Celebrations",
  "Outdoor Spaces",
];

const categories = [
  "All",
  ...CATEGORY_ORDER.filter((cat) => images.some((img) => img.category === cat)),
];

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

const TALL = "row-span-2";
const BIG = BENTO[0];
const PEOPLE = ["Activities", "Celebrations"];

// Wide and tall tiles cut heads off landscape photos of people, so those only use
// the standard or big tile. Portrait photos get a tall tile; the rest follow BENTO.
function withTiles(list) {
  let people = 0;
  let other = 0;
  return list.map((img) => {
    if (img.tall) return { ...img, tile: TALL };
    if (PEOPLE.includes(img.category)) return { ...img, tile: people++ % 7 === 0 ? BIG : "" };
    return { ...img, tile: BENTO[other++ % BENTO.length] };
  });
}

// === Single image card ===
const ImageCard = React.memo(function ImageCard({ img, index }) {
  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl bg-purple-100 shadow-md ${img.tile}`}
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
    return withTiles(
      active === "All" ? images : images.filter((img) => img.category === active),
    );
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