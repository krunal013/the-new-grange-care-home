"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  MenuRestaurantIcon,
  SpoonAndForkIcon,
} from "@hugeicons/core-free-icons/index";

// ---------------------------------------------------------------------------
// Menu data — transcribed directly from the Summer/Winter 4-week rotation
// spreadsheets supplied by the home. Each day lists Breakfast, Lunch and
// Supper. Where the source sheet separated a main course from its pudding
// on its own line, that split is preserved as `main` / `dessert`; otherwise
// the full text is kept together exactly as written so nothing is lost.
// ---------------------------------------------------------------------------

const menuData = {
  summer: {
    label: "Summer",
    weeks: [
      {
        title: "Week 1",
        days: {
          Monday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Chicken & Ham Pie with new potatoes & vegetables or Cheese Slice - Vanilla Cheesecake",
            supper: "Pate on toast, soup of the day and assorted sandwiches. Strawberries Mousse",
          },
          Tuesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Shepherds Pie with sauted or creamed potatoes and vegetables or Frittata - Mandarins & ice cream",
            supper: "Quiche , soup of the day and assorted sandwiches. Banana Custard",
          },
          Wednesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Fishcakes or Sweet & Sour Pork with rice Creamed Potatoes & Vegetables - Coconut & Jam Sponge with custard",
            supper: "Cheese on toast , soup of the day and assorted sandwiches. Gooseberry Fool",
          },
          Thursday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Gammon with cheese sauce or vegetable lasagna served with sauted potatoes & Vegetables - Chocolate Mousse",
            supper: "Sausage Rolls, soup of the day and assorted sandwiches. Ice cream Roll",
          },
          Friday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Fried Fish or Ham & Egg served with Chips or creamed potatoes & Peas Apple Pie & cream",
            supper: "Jacket Potatoes & Beans, soup of the day and assorted sandwiches. Crème Caramel",
          },
          Saturday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Beef Casserole or Cauliflower & Broccoli bake served creamed potatoes & Vegetables - Fruit Flan",
            supper: "Chicken Nuggets, Soup of the day and assorted sandwiches. Strawberries with cream",
          },
          Sunday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Roast Chicken & Stuffing or Omelette with Roast/Mashed Potatoes, & Vegetables - Trifle",
            supper: "Pork pie/cheese & pickles, soup of the day and assorted sandwiches. Jelly & icecream",
          },
        },
      },
      {
        title: "Week 2",
        days: {
          Monday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Corned beef hash or Caulilflower Cheese Bake and vegetables - Egg Custard Tart",
            supper: "Diced Ham & Pot Salad, soup of the day and assorted sandwiches. Lemon Mousse",
          },
          Tuesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Salmon with parsley sauce or Frittata served with sauted potatoes & vegetables - Banoffee Pie",
            supper: "Crumpets, soup of the day and assorted sandwiches. Fruit Jelly",
          },
          Wednesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Chicken Lasagna or lamb hot pot served with Creamed Potatoes & Vegetables - Apple Crumble",
            supper: "Quiche, soup of the day and assorted sandwiches. Mandarins & cream",
          },
          Thursday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Meatballs in tomato & herb sauce or Spam Fritters with croquette potatoes & Vegetables - Chocolate Cheesecake",
            supper: "Soup of the day, Cheese & Onion Slice or Sandwiches | Bananas & Custard",
          },
          Friday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Scampi or Ham, Egg & Chips, Creamed Potatoes & Peas. | Gateaux",
            supper: "Soup of the day, Potato Skins or Sandwiches. | Raspberry Meringues.",
          },
          Saturday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Butter Chicken & Rice or Veg Chilli & Fresh Veg | Pineapple Sponge & Custard",
            supper: "Soup of the Day, Pate on crackers or Sandwiches | Fresh Fruit Yoghurts",
          },
          Sunday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Roast Lamb or Stir Fry, Roast Veg/Creamed Potatoes & Fresh Veg | Trifle",
            supper: "Soup of the Day, Cheese & Broccoli Flan or Sandwiches | Doughnuts",
          },
        },
      },
      {
        title: "Week 3",
        days: {
          Monday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Veggie Burgers or Sausage Plait with Saute Potatoes & Fresh Veg | Rhubarb Crumble & Cream",
            supper: "Soup of the Day, Jacket Potatoes & Coleslaw or Sandwiches | Raspberry Whip",
          },
          Tuesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Haddock Fishcakes with New Potatoes or Sweet & Sour Chicken & rice | Fruit Flan",
            supper: "Soup of the Day, Cheese on Toast or Sandwiches | Butterscotch Mousse",
          },
          Wednesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Steak & Mushroom Pie with croquettes potatoes or Cheesy Pasta & Fresh Veg | Chocolate Sponge with choc custard",
            supper: "Soup of the Day, Chicken Slice or Sandwiches | Crème Caramel",
          },
          Thursday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Shepherds Pie or Quiche,new potatoes & salad | Jam & Coconut Sponge and Custard",
            supper: "Soup of the Day, Cheesy Potato skins or Sandwiches | Bananas & Custard",
          },
          Friday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Fried Fish or Ham & eggs with Chips/Creamed potatoes & Peas | Bakewell Tart & cream",
            supper: "Soup of the Day, Chicken Nuggets or Sandwiches | Fruit Cocktail & ice cream",
          },
          Saturday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Chicken in breadcrumbs or Cauliflower Cheese with New/Creamed Potatoes | Lemon Cheesecake",
            supper: "Soup of the Day, Sausage Rolls or Sandwiches | Fresh Strawberries & cream",
          },
          Sunday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Roast Pork or Omelette with Roast/Creamed Potatoes & Fresh Veg | Trifle",
            supper: "Soup of the Day,Pork Pie/cheese & pickles or Sandwiches | Jelly and ice cream",
          },
        },
      },
      {
        title: "Week 4",
        days: {
          Monday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Cottage Pie or sausage/meash & beans with Potatoes & Fresh Veg | Lemon Cheesecake",
            supper: "Soup of the day, Cheese & Onion Slice or Sandwiches | Ice cream Roll",
          },
          Tuesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Salmon with parsley sauce or Quiche with salad & croquette potatoes Chocolate Brownies",
            supper: "Soup of the Day, Cheese on Toast or Sandwiches. | Doughnuts",
          },
          Wednesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Savoury Mince Potatoes or Tuna & Sweetcorn Pasta & Fresh Rhubard Crumble & custard",
            supper: "Soup of the Day, Jacket Potatoes & Sandwiches | Strawberry Mousse",
          },
          Thursday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Chicken Curry with rice or Frittata ,Potatoes & fresh Veg | Apple Pie",
            supper: "Soup of the Day, Chicken Nuggets with Coleslaw or Sandwiches | Jelly with cream",
          },
          Friday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Scampi or Ham, Eggs & Chips, Creamed Potatoes & Peas | Lemon Sponge & custard",
            supper: "Soup of the Day, Potato Skins or Sandwiches | Icecream",
          },
          Saturday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Spaghetti Bolognaise or Quiche with potatoes Potatoes & Fresh Veg | Banoffee Pie",
            supper: "Soup of the Day & Pizza or | Fresh Fruit Yoghurts",
          },
          Sunday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Roast Chicken or Omelette /Creamed Potatoes & fresh veg | Trifle",
            supper: "Soup of the Day, Fish Fingers with beans or Sandwiches | Ice Cream Roll",
          },
        },
      },
    ],
  },
  winter: {
    label: "Winter",
    weeks: [
      {
        title: "Week 1",
        days: {
          Monday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Vegetable Lasagne or Chicken Kiev with Fresh Vegetables Rice Pudding & Jam",
            supper: "Chicken Goujons , soup of the day and assorted sandwiches. Bananas & Custard",
          },
          Tuesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Smoked Haddock with parsley - fresh vegetables or Frittata - Chocolate Sponge & chocolate custard",
            supper: "Potato Skins, sopu of the day and assorted sandwiches. Fruit Jelly & Cream",
          },
          Wednesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Shepherds Pie or Sausage,mash & beans with Fresh Veg Bread & Butter Pudding with Custard",
            supper: "Cheese Slices, soup of the day and assorted sandwiches. Chocolate Mousse",
          },
          Thursday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Lamb Casserole or Chicken Slice served with saute potatoes - Fresh Vegetables Jam Coconut Sponge & custard",
            supper: "Fish Fingers andwiches, soup of the day and assorted sandwiches. Mandarins & Cream",
          },
          Friday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Scampi or Ham & Egg served with Chips or & Peas Apricot Crumble & cream",
            supper: "Cheese on toast, soup of the day and assorted sandwiches. Fruit Cocktail & Cream",
          },
          Saturday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Beef Stew & dumplings or Omelette served with Saute or creamed potatoes Fruit Flan",
            supper: "Quiche, Soup of the day and assorted sandwiches. Crème Caramel",
          },
          Sunday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Roast Chicken or Stir fry with Roast/Mashed Potatoes, & Vegetables Trifle",
            supper: "Pate on Toast , soup of the day and assorted sandwiches. Fresh Fruit Yoghurt",
          },
        },
      },
      {
        title: "Week 2",
        days: {
          Monday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Spam Fritters or Frittata, croquette potatoes and vegetables - Banoffee Pie",
            supper: "Jacket Potatoes with Beans, soup of the day and assorted sandwiches. Doughnuts",
          },
          Tuesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Poached Salmon in Cheese Sauce or Vegetable Lasagne served with mashed potatoes & vegetables Apple Charlotte & Cream",
            supper: "Cheese and Crackers , soup of the day and assorted sandwiches. Bananas & custard",
          },
          Wednesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Chicken Breast in breadcrumbs or sausage and onions served with chips/mashed Potatoes & Vegetables Chocolate Cheesecakes",
            supper: "Quiche, soup of the day and assorted sandwiches. Strawberries & Cream",
          },
          Thursday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Shepherds Pie or Cheese & Onion Omelette with parmentier potatoes & Vegetables - Bread & Butter Pudding",
            supper: "Chicken Nuggets & Coleslaw,soup of the day and assorted sandwiches Butterscotch Mousse",
          },
          Friday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Fried Fish or Ham, Egg & Chips, Creamed/saute Potatoes & Peas. | Sultana Sponge & Custard",
            supper: "Soup of the day, Potato Skins or Sandwiches. | Fruit Cocktail & Cream",
          },
          Saturday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Butter Chicken & Rice or Corned Beef Hash with croquette potatoes & Fresh Veg | Treacle Tart",
            supper: "Soup of the Day, Crumpets or Sandwiches | Banana Custard",
          },
          Sunday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Roast Beef or Omelette Roast /Creamed Potatoes & Fresh Veg | Trifle",
            supper: "Soup of the Day, Cheese on Toast or Sandwiches | Arctic Roll",
          },
        },
      },
      {
        title: "Week 3",
        days: {
          Monday: {
            breakfast: "Cooked Beakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Cottage Pie or Vegetable Lasagna with Fresh Veg | Apricot Crumble & Custard",
            supper: "Soup of the Day, Chicken Nuggets or Sandwiches | Raspberry Fool",
          },
          Tuesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Fish Cakes or Cheese & Onion Pie with Sauteed Potatoes & Fresh Veg | Chocolate Brownies",
            supper: "Soup of the Day,Sausage Rolls or Sandwiches | Butterscotch Mousse",
          },
          Wednesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Sausages with onion gravy with mashed potatoes or Chilli Con Carne with rice & fresh Veg | Fresh Fruit Flan",
            supper: "Soup of the Day,Cheese on toast or Sandwiches | Doughnuts",
          },
          Thursday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Chicken Casseroles or Tomato & Herb Pasta with croquette Potatoes & Fresh Veg | Lemon Sponge & Custard",
            supper: "Soup of the Day,Potato skins or Sandwiches | Fruit Jelly & cream",
          },
          Friday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Scampi or Ham & eggs with Chips/Creamed potatoes & Peas | Pineapple Upside Pudding",
            supper: "Soup of the Day, Quiche or Sandwiches | Crème Caramel",
          },
          Saturday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Lamb Casserole or Cauliflower Cheese with Dauphinoise Potatoes | Rhubarb Crumble & Custard",
            supper: "Soup of the Day, Pate on Toast or Sandwiches | Fresh Fruit Yoghurts",
          },
          Sunday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Roast Chicken or Omelette with Roast/Creamed Potatoes & Fresh Veg | Trifle",
            supper: "Soup of the Day, Jacket Potato served with coleslaw or Sandwiches | Choice of Ice Creams",
          },
        },
      },
      {
        title: "Week 4",
        days: {
          Monday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Chicken & Mushroom Pie or Frittata with Mashed Potatoes & Fresh Veg | Jam Coconut Sponge",
            supper: "Soup of the day,Pate on toast or Sandwiches | Selection of Ice creams",
          },
          Tuesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Fish Pie or Vegetable Lasagna with Mashed/saute Potatoes & fresh Veg | Cheesecake",
            supper: "Soup of the Day, Potato Skins or Sandwiches. | Banana Custard",
          },
          Wednesday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Cottage Pie or Potato & Cheese Pasta with Mashed Potatoes & Fresh Veg Banoffie Pie",
            supper: "Soup of the Day, Sausage Rolls & Sandwiches | Strawberries & Cream",
          },
          Thursday: {
            breakfast: "Cooked Breakfast, Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Chicken Chasseur or Omelette with croquette/mashed Potatoes & fresh Veg | Bread & Butter Pudding",
            supper: "Soup of the Day, Chicken Nuggets with coleslaw or Sandwiches | Butterscotch Mousse",
          },
          Friday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Fried Fish or Ham, Eggs & Chips, Creamed Potatoes & Peas | Sultana Sponge & Custard",
            supper: "Soup of the Day,Jacket Potato with beans & cheese or Sandwiches | Fruit Cocktail & Cream",
          },
          Saturday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Butter Chicken or Corned Beef Hash with Creamed Potatoes & Fresh Veg | Gateaux",
            supper: "Soup of the Day & Quiche | Crème Caramel",
          },
          Sunday: {
            breakfast: "Assorted cereals, toast and porridge. Fruit juice, tea and coffee",
            lunch: "Roast Pork or Omelette with Roast/Mashed Potatoes | Trifle",
            supper: "Soup of the Day,Cheese on toast or Sandwiches | Ice Cream Roll",
          },
        },
      },
    ],
  },
};

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Splits a meal string on the reliable " | " separator (which marks a real
// line break in the source sheet, almost always main course / pudding).
// If there's no such separator the text is shown as a single line — safer
// than guessing at a split point.
function splitMeal(text) {
  if (!text) return { main: "", dessert: null };
  const idx = text.indexOf(" | ");
  if (idx === -1) return { main: text, dessert: null };
  return { main: text.slice(0, idx).trim(), dessert: text.slice(idx + 3).trim() };
}

function MealRow({ label, text }) {
  const { main, dessert } = splitMeal(text);
  return (
    <div className="py-4 border-b border-[#eadcff] last:border-b-0">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c3aed]">
        {label}
      </span>
      <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#3d315b]">
        {main}
      </p>
      {dessert && (
        <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-[#6d5b8c] italic">
          {dessert}
        </p>
      )}
    </div>
  );
}

function DayCard({ day, meals }) {
  return (
    <div className="rounded-[24px] border border-[#eadcff] bg-white px-5 py-2 sm:px-6">
      <h5 className="pt-4 text-lg font-semibold text-[#2d1b4e]">{day}</h5>
      <MealRow label="Breakfast" text={meals.breakfast} />
      <MealRow label="Lunch" text={meals.lunch} />
      <MealRow label="Supper" text={meals.supper} />
    </div>
  );
}

const foodGallery = [
  { img: "/assets/IMG/FOOD/Food1.webp", title: "Freshly Prepared Meals" },
  { img: "/assets/IMG/FOOD/Food2.webp", title: "Home-Cooked Favourites" },
  { img: "/assets/IMG/FOOD/Food3.webp", title: "Nutritious & Tasty" },
  { img: "/assets/IMG/FOOD/Food4.webp", title: "Made With Care" },
];

export default function DiningMenu() {
  const [showMenu, setShowMenu] = useState(false);
  const [activeSeason, setActiveSeason] = useState("summer");
  const [activeWeek, setActiveWeek] = useState(0);

  const season = menuData[activeSeason];
  const week = season.weeks[activeWeek];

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
                  Discover Our Daily Menu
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
              <span>{showMenu ? "Hide Menu" : "Check Our Menu"}</span>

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
                {season.label} 4-Week Rotating Menu
              </span>

              <h3 className="mt-3 text-3xl lg:text-5xl font-semibold text-[#2d1b4e]">
                Delicious Meals,
                <span className="italic text-[#7c3aed] block mt-2">
                  Made with Care
                </span>
              </h3>

              <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-[#6d5b8c] leading-relaxed">
                Breakfast, lunch, supper and evening tea with sandwiches, with two
                choices at every sitting and menus that change regularly, so
                there&apos;s always something new to enjoy.
              </p>

              <div className="mt-8 inline-flex rounded-full border border-[#eadcff] bg-white p-1 shadow-sm">
                {["summer", "winter"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setActiveSeason(s);
                      setActiveWeek(0);
                    }}
                    className={`rounded-full px-5 py-2 text-md cursor-pointer font-semibold capitalize transition-all duration-300 ${
                      activeSeason === s
                        ? "bg-purple-600 text-white shadow-md"
                        : "text-[#6d5b8c] hover:text-[#7c3aed]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* WEEK TABS + DAY CARDS */}
            <div className="p-5 md:p-8 space-y-8">
              <div className="flex gap-8 overflow-x-auto border-b border-[#eadcff]">
                {season.weeks.map((w, index) => (
                  <button
                    key={w.title}
                    type="button"
                    onClick={() => setActiveWeek(index)}
                    className={`relative shrink-0 pb-4 cursor-pointer text-sm sm:text-base font-semibold transition-colors duration-300 ${
                      activeWeek === index
                        ? "text-[#7c3aed]"
                        : "text-[#6d5b8c] hover:text-[#2d1b4e]"
                    }`}
                  >
                    {w.title}

                    <span
                      className={`absolute bottom-[-1px] left-0 h-[3px] rounded-full bg-purple-600 transition-all duration-300 ${
                        activeWeek === index ? "w-full" : "w-0"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#7c3aed]">
                    The New Grange Menu
                  </span>

                  <h4 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#2d1b4e]">
                    {season.label} - {week.title}
                  </h4>
                </div>

                <span className="rounded-full bg-white border border-[#eadcff] px-4 py-2 text-sm font-semibold text-[#7c3aed]">
                  7 Day Menu
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {weekdays.map((day) => (
                  <DayCard key={day} day={day} meals={week.days[day]} />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#6d5b8c] text-center pt-2">
                Tea, coffee, squash and water are available with every meal.
                Morning coffee and afternoon tea are served daily with
                fresh home-made cakes, a selection of biscuits and fresh
                fruit, with additional snacks available throughout the
                day. Vegetarian, gluten-free, diabetic, low-fat, low-sodium and
                other special diets are all catered for, and residents can eat in
                the dining room, the lounge or their own room.
              </p>
            </div>

            {/* FOOD GALLERY */}
            <div className="border-t border-[#eadcff] px-6 py-10 sm:px-8 sm:py-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h4 className="text-2xl font-semibold text-[#2d1b4e]">
                    Fresh Home-Cooked Meals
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