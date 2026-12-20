"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  MenuRestaurantIcon,
  SnowIcon,
  SpoonAndForkIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons";
import { drinks, everyDay, menus, summerMonths } from "@/components/Data/weeklyMenu";
import { useToday } from "@/lib/useToday";

const SEASONS = [
  { key: "summer", label: "Summer", icon: Sun03Icon },
  { key: "winter", label: "Winter", icon: SnowIcon },
];

const isSummer = (month) => month >= summerMonths.from && month <= summerMonths.to;

// One meal: its name, then the dishes
function Meal({ label, className = "", children }) {
  return (
    <div className={`bg-white p-5 sm:p-6 ${className}`}>
      <h5 className="text-sm font-semibold text-[#7c3aed]">{label}</h5>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Extra({ label, children }) {
  return (
    <div>
      <dt className="text-sm text-[#6d5b8c]">{label}</dt>
      <dd className="text-base text-[#3d315b]">{children}</dd>
    </div>
  );
}

function WeeklyMenu() {
  const today = useToday();
  const [pickedSeason, setPickedSeason] = useState(null);
  const [pickedDay, setPickedDay] = useState(null);
  const tabsRef = useRef(null);

  // Opens on the current season and on today, until the visitor chooses.
  const season = pickedSeason ?? (today && isSummer(Number(today.slice(5, 7))) ? "summer" : "winter");
  const todayIndex = today ? (new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7 : null;
  const dayIndex = pickedDay ?? todayIndex ?? 0;
  const { name, summary, days } = menus[season];
  const menu = days[dayIndex];

  // Keep the chosen day's tab in view. Scrolls the line only, never the page.
  useEffect(() => {
    const line = tabsRef.current;
    const tab = line.children[dayIndex];
    line.scrollTo({
      left: tab.offsetLeft - (line.clientWidth - tab.offsetWidth) / 2,
      behavior: pickedDay === null ? "instant" : "smooth",
    });
  }, [dayIndex, pickedDay]);

  return (
    <div className="p-5 md:p-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div aria-live="polite">
          <h4 className="text-2xl font-semibold text-[#2d1b4e] sm:text-3xl">{name}</h4>
          <p className="mt-1 text-[#6d5b8c]">{summary}</p>
        </div>

        <div
          role="group"
          aria-label="Choose a season"
          className="flex shrink-0 gap-1 rounded-2xl border border-[#eadcff] bg-white p-1"
        >
          {SEASONS.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={season === item.key}
              onClick={() => setPickedSeason(item.key)}
              className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 font-semibold transition-colors duration-300 ${
                season === item.key
                  ? "bg-purple-600 text-white"
                  : "text-[#6d5b8c] hover:text-[#2d1b4e]"
              }`}
            >
              <HugeiconsIcon icon={item.icon} size={19} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Day tabs: one line, with an underline that slides to the chosen day */}
      <MotionConfig reducedMotion="user">
        <div className="mt-5 border-b border-[#eadcff]">
          <motion.div
            ref={tabsRef}
            layoutScroll
            className="relative flex gap-7 overflow-x-auto pr-16 [scrollbar-width:none] max-lg:[mask-image:linear-gradient(to_right,black_82%,transparent)] lg:justify-between lg:pr-0"
          >
            {days.map(({ day }, i) => (
              <button
                key={day}
                type="button"
                aria-pressed={dayIndex === i}
                onClick={() => setPickedDay(i)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap pb-4 pt-2 text-base font-semibold transition-colors duration-300 ${
                  dayIndex === i ? "text-[#7c3aed]" : "text-[#6d5b8c] hover:text-[#2d1b4e]"
                }`}
              >
                {day}
                {dayIndex === i && (
                  <motion.span
                    layoutId="menu-day-underline"
                    className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-purple-600"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
              </button>
            ))}
          </motion.div>
        </div>
      </MotionConfig>

      {/* The chosen day */}
      <div
        key={`${season}-${dayIndex}`}
        role="group"
        aria-label={`${menu.day}, ${name}`}
        className="activity-section mt-5 grid gap-px overflow-hidden rounded-[24px] border border-[#eadcff] bg-[#eadcff] lg:grid-cols-[1fr_2.4fr_1.2fr]"
      >
        <Meal label="Breakfast">
          <p className="text-lg font-semibold text-[#2d1b4e]">{menu.breakfast}</p>
        </Meal>

        <Meal label="Lunch">
          <p className="text-lg font-semibold text-[#2d1b4e]">
            {menu.lunch} <span className="font-normal italic text-[#6d5b8c]">or</span>{" "}
            {menu.secondChoice}
          </p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-5">
            <Extra label="Vegetables">{menu.vegetables}</Extra>
            <Extra label="Potatoes or side">{menu.side}</Extra>
            <Extra label="Pudding">{menu.pudding}</Extra>
          </dl>
        </Meal>

        <Meal label="Supper">
          <p className="text-lg font-semibold text-[#2d1b4e]">{menu.supper}</p>
          <dl className="mt-4">
            <Extra label="Pudding">{menu.supperPudding}</Extra>
          </dl>
        </Meal>
      </div>

      <div className="mt-5 space-y-1.5 text-[15px] leading-relaxed text-[#6d5b8c]">
        <p>
          <span className="font-semibold text-[#2d1b4e]">Available every day:</span> {everyDay}
        </p>
        <p>
          <span className="font-semibold text-[#2d1b4e]">Drinks:</span> {drinks}
        </p>
        <p>
          This is an example weekly menu. Meals can be adapted to individual dietary needs and
          preferences, including vegetarian, gluten-free, diabetic, low-fat and low-sodium diets, and
          residents can eat in the dining room, the lounge or their own room.
        </p>
      </div>
    </div>
  );
}

const foodGallery = [
  { img: "/assets/IMG/FOOD/Food1.webp", title: "A Hearty Plateful" },
  { img: "/assets/IMG/FOOD/Food2.webp", title: "Home-Cooked Favourites" },
  { img: "/assets/IMG/FOOD/Food3.webp", title: "Nutritious & Tasty" },
  { img: "/assets/IMG/FOOD/Food4.webp", title: "Plenty of Vegetables" },
];

export default function DiningMenu() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      {/* BUTTON */}
      <div className="mt-10 px-4">
        <div className="max-w-7xl mx-auto rounded-[28px] border border-[#eadcff] bg-[#faf7ff] px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* LEFT CONTENT */}
            <div className="flex items-start gap-4">
              {/* ICON */}
              <div className="h-14 w-14 min-w-[56px] rounded-2xl bg-white border border-purple-200 flex items-center justify-center">
                <span className="">
                  <HugeiconsIcon size={30} icon={MenuRestaurantIcon} />
                </span>
              </div>

              {/* TEXT */}
              <div>
                <span className="mt-2 text-2xl sm:text-3xl font-semibold text-[#2d1b4e] leading-tight">
                  See What&apos;s Cooking
                </span>

                <p className="mt-3 text-sm sm:text-base text-[#6d5b8c] leading-relaxed max-w-2xl">
                  Barry, our chef since 2010, cooks everything fresh in our own
                  kitchen. Take a peek at the comforting, home-style meals your
                  loved one can look forward to each day.
                </p>
              </div>
            </div>

            {/* BUTTON */}
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="group cursor-pointer inline-flex items-center gap-3 rounded-full bg-purple-600 text-white px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-300 hover:-translate-y-[2px] hover:shadow-lg"
            >
              <span>{showMenu ? "Hide Menu" : "View the Menu"}</span>

              <span
                className={`transition-transform duration-300 ${
                  showMenu ? "rotate-180" : ""
                }`}
              >
                <HugeiconsIcon icon={SpoonAndForkIcon} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* EXPANDABLE MENU */}
      <div
        className={`overflow-hidden transition-all duration-700 ease-in-out ${
          showMenu ? "max-h-[20000px] opacity-100 mt-10" : "max-h-0 opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
          <div className="rounded-[32px] border border-[#eadcff] bg-[#faf7ff] overflow-hidden">
            {/* TOP HEADER */}
            <div className="text-center px-6 py-8 border-b border-[#eadcff]">
              <span className="text-[11px] tracking-[0.25em] uppercase text-[#7c3aed]">
                Our Seasonal Menus
              </span>

              <h3 className="mt-3 text-3xl lg:text-5xl font-semibold text-[#2d1b4e]">
                Home Cooking,
                <span className="italic text-[#7c3aed] block mt-2">
                  Fresh Every Day
                </span>
              </h3>

              <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-[#6d5b8c] leading-relaxed">
                Home-cooked breakfast, lunch and supper, with two main choices at
                lunchtime, home-made cakes every afternoon, and menus that change with
                the seasons.
              </p>
            </div>

            <WeeklyMenu />

            {/* FOOD GALLERY */}
            <div className="border-t border-[#eadcff] px-6 py-10 sm:px-8 sm:py-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h4 className="text-2xl font-semibold text-[#2d1b4e]">
                    Straight From Our Kitchen
                  </h4>

                  <p className="text-[#6d5b8c] mt-2 text-sm sm:text-base">
                    Mealtimes are a social highlight of the day, and families are
                    always welcome to stay and eat with their loved one.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                {foodGallery.map((item, index) => (
                  <div key={index} className="group">
                    <div className="overflow-hidden rounded-[24px] shadow-md">
                      <img
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        className="h-[180px] sm:h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <h5 className="mt-4 text-lg font-medium text-[#a197b3] text-center">
                      {item.title}
                    </h5>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}