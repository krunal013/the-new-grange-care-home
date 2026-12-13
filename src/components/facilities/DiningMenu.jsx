"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  MenuRestaurantIcon,
  SpoonAndForkIcon,
} from "@hugeicons/core-free-icons/index";
import { everyDay, weekCommencing, weeklyMenu } from "@/components/Data/weeklyMenu";

function MealRow({ label, children }) {
  return (
    <div className="py-4 border-b border-[#eadcff] last:border-b-0">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c3aed]">
        {label}
      </span>
      <div className="mt-1.5 space-y-1 text-sm sm:text-[15px] leading-relaxed text-[#3d315b]">
        {children}
      </div>
    </div>
  );
}

const Or = () => <span className="italic text-[#6d5b8c]">or </span>;

function DayCard({ menu }) {
  return (
    <div className="rounded-[24px] border border-[#eadcff] bg-white px-5 py-2 sm:px-6">
      <h5 className="pt-4 text-lg font-semibold text-[#2d1b4e]">{menu.day}</h5>
      <MealRow label="Breakfast">
        <p>{menu.breakfast}</p>
      </MealRow>
      <MealRow label="Lunch">
        <p className="font-medium">{menu.lunch}</p>
        <p className="font-medium">
          <Or />
          {menu.secondChoice}
        </p>
        <p className="text-[#6d5b8c]">Vegetables: {menu.vegetables}</p>
        <p className="text-[#6d5b8c]">Potatoes: {menu.potatoes}</p>
      </MealRow>
      <MealRow label="Lunchtime sweet">
        <p>{menu.sweet}</p>
        <p>
          <Or />
          {menu.coldSweet} <span className="text-[#6d5b8c]">(cold sweet)</span>
        </p>
      </MealRow>
      <MealRow label="Afternoon cake">
        <p>{everyDay.afternoonCake}</p>
      </MealRow>
      <MealRow label="Supper">
        <p>{menu.supper}</p>
        <p>
          <Or />
          {everyDay.supperAlternative}
        </p>
      </MealRow>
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
            <div className="text-center px-6 py-10 sm:py-14 border-b border-[#eadcff]">
              <span className="text-[11px] tracking-[0.25em] uppercase text-[#7c3aed]">
                Our Weekly Menu
              </span>

              <h3 className="mt-3 text-3xl lg:text-5xl font-semibold text-[#2d1b4e]">
                Home Cooking,
                <span className="italic text-[#7c3aed] block mt-2">
                  Fresh Every Day
                </span>
              </h3>

              <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-[#6d5b8c] leading-relaxed">
                Home-cooked breakfast, lunch and supper, with two main choices at
                lunchtime, home-made cakes every afternoon, and a menu that changes
                regularly to keep mealtimes interesting.
              </p>
            </div>

            {/* DAY CARDS */}
            <div className="p-5 md:p-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#7c3aed]">
                    On the table
                  </span>

                  <h4 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#2d1b4e]">
                    Week commencing {weekCommencing}
                  </h4>
                </div>

                <span className="rounded-full bg-white border border-[#eadcff] px-4 py-2 text-sm font-semibold text-[#7c3aed]">
                  {everyDay.cereals}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {weeklyMenu.map((menu) => (
                  <DayCard key={menu.day} menu={menu} />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#6d5b8c] text-center pt-2">
                Every meal comes with a choice of drinks: tea, coffee, squash or
                water. We stop for coffee in the morning and tea in the
                afternoon, with home-made cake, biscuits and fresh fruit, and
                there are snacks for anyone who is peckish in between.
                Vegetarian, gluten-free, diabetic, low-fat, low-sodium and
                other special diets are all catered for, and residents can eat in
                the dining room, the lounge or their own room.
              </p>
            </div>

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