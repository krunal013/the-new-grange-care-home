"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Apple01Icon,
  BeachIcon,
  DrumIcon,
  FavouriteIcon,
  FlowerIcon,
  FlowerPotIcon,
  HeartHandshakeIcon,
  LaurelWreath01Icon,
  Mic01Icon,
  MusicNoteSquare01Icon,
  PineTreeIcon,
  Plant02Icon,
  PumpkinIcon,
  ShellfishIcon,
  SnowIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons";
import { activityPlan, planYear } from "@/components/Data/activityPlan";
import { useToday } from "@/lib/useToday";

const BALLROOM = "Ballroom dancing";
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// One icon per month, January to December.
const MONTH_ICONS = [
  SnowIcon,
  FavouriteIcon,
  Plant02Icon,
  FlowerPotIcon,
  FlowerIcon,
  BeachIcon,
  ShellfishIcon,
  Sun03Icon,
  Apple01Icon,
  PumpkinIcon,
  LaurelWreath01Icon,
  PineTreeIcon,
];

// The regular highlights, each with its own colour and icon in the calendar.
const HIGHLIGHTS = {
  drumming: {
    label: "Drumming",
    icon: DrumIcon,
    match: (day) => day.am === "Drumming",
    solid: "bg-[#5C8A2B]",
    text: "text-[#4F7326]",
    tint: "bg-[#F0F8EA]",
  },
  rosie: {
    label: "Rosie, pet therapy",
    icon: HeartHandshakeIcon,
    match: (day) => Boolean(day.rosie),
    solid: "bg-[#7A55BD]",
    text: "text-[#6E4EA7]",
    tint: "bg-[#F6F0FF]",
  },
  entertainment: {
    label: "Live entertainment",
    icon: Mic01Icon,
    match: (day) => Boolean(day.guest) && day.guest !== BALLROOM,
    solid: "bg-[#3F75BA]",
    text: "text-[#3568AA]",
    tint: "bg-[#EEF5FF]",
  },
  ballroom: {
    label: BALLROOM,
    icon: MusicNoteSquare01Icon,
    match: (day) => day.guest === BALLROOM,
    solid: "bg-[#C9557A]",
    text: "text-[#B14E6B]",
    tint: "bg-[#FFF0F4]",
  },
};
const highlightsOf = (day) => Object.keys(HIGHLIGHTS).filter((key) => HIGHLIGHTS[key].match(day));

// 0 = Monday
const weekdayOf = (month, date) => (new Date(Date.UTC(planYear, month, date)).getUTCDay() + 6) % 7;

// Today's month and date, or null outside the plan's year.
function usePlanDay() {
  const [year, month, date] = (useToday() ?? "0-0-0").split("-").map(Number);
  return year === planYear ? { month: month - 1, date } : null;
}

function Entry({ label, highlight, children }) {
  const style = HIGHLIGHTS[highlight];
  return (
    <div>
      {label && <p className="text-xs font-semibold text-[#6d5b8c]">{label}</p>}
      <p
        className={`flex items-start gap-1.5 text-[15px] leading-snug ${
          style ? `font-semibold ${style.text}` : "text-[#3d315b]"
        }`}
      >
        {style && <HugeiconsIcon icon={style.icon} size={17} className="mt-px shrink-0" />}
        {children}
      </p>
    </div>
  );
}

function DayEntries({ day }) {
  return (
    <div className="space-y-2.5">
      {day.guest && (
        <Entry highlight={day.guest === BALLROOM ? "ballroom" : "entertainment"}>{day.guest}</Entry>
      )}
      {day.rosie && <Entry highlight="rosie">Rosie, pet therapy</Entry>}
      {day.am && (
        <Entry label="Morning" highlight={day.am === "Drumming" ? "drumming" : undefined}>
          {day.am}
        </Entry>
      )}
      {day.pm && <Entry label="Afternoon">{day.pm}</Entry>}
      {day.also && <Entry label="Also">{day.also}</Entry>}
    </div>
  );
}

// Large screens: the full month, with every activity written on its day.
function FullCalendar({ month, days, todayDate }) {
  return (
    <div className="hidden overflow-hidden rounded-[28px] border border-[#eadcff] bg-white lg:block">
      <div className="grid grid-cols-7 bg-[#7c3aed] text-center text-sm font-semibold text-white">
        {WEEKDAYS.map((name) => (
          <span key={name} className="py-3">
            {name}
          </span>
        ))}
      </div>
      <ol className="grid grid-cols-7 gap-px bg-[#eadcff]">
        {Array.from({ length: weekdayOf(month, 1) }, (_, i) => (
          <li key={`before-${i}`} aria-hidden="true" className="bg-[#faf7ff]" />
        ))}
        {days.map((day, i) => {
          const date = i + 1;
          const tint = HIGHLIGHTS[highlightsOf(day)[0]]?.tint ?? "bg-white";
          return (
            <li key={date} className="bg-white">
              <div
                className={`h-full min-h-[150px] p-3 ${tint}`}
              >
                <p className="mb-2 flex items-center gap-2 text-lg font-semibold text-[#2d1b4e]">
                  <span className="sr-only">{WEEKDAYS[weekdayOf(month, date)]}</span>
                  <span
                    className={
                      date === todayDate
                        ? "flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-white"
                        : ""
                    }
                  >
                    {date}
                  </span>
                  {date === todayDate && <span className="text-sm text-purple-700">Today</span>}
                </p>
                <DayEntries day={day} />
              </div>
            </li>
          );
        })}
        {Array.from({ length: 6 - weekdayOf(month, days.length) }, (_, i) => (
          <li key={`after-${i}`} aria-hidden="true" className="bg-[#faf7ff]" />
        ))}
      </ol>
    </div>
  );
}

// Phones and tablets: a small calendar. Tapping a date shows that day's activities.
function CompactCalendar({ month, days, todayDate, selected, onSelect }) {
  return (
    <div className="lg:hidden">
      <div className="rounded-[28px] border border-[#eadcff] bg-white p-3 sm:p-5">
        <div className="grid grid-cols-7 pb-2 text-center text-xs font-semibold text-[#7c3aed] sm:text-sm">
          {WEEKDAYS.map((name) => (
            <abbr key={name} title={name} className="no-underline">
              {name.slice(0, 3)}
            </abbr>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {days.map((day, i) => {
            const date = i + 1;
            const keys = highlightsOf(day);
            const on = date === selected;
            return (
              <button
                key={date}
                type="button"
                aria-pressed={on}
                aria-label={[
                  `${WEEKDAYS[weekdayOf(month, date)]} ${date} ${activityPlan[month].name}`,
                  ...keys.map((key) => HIGHLIGHTS[key].label),
                ].join(", ")}
                onClick={() => onSelect(date)}
                style={i === 0 ? { gridColumnStart: weekdayOf(month, 1) + 1 } : undefined}
                className={`flex h-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl text-base font-semibold transition-all duration-200 sm:h-14 ${
                  on
                    ? "bg-purple-600 text-white"
                    : `${HIGHLIGHTS[keys[0]]?.tint ?? "bg-[#faf7ff]"} text-[#2d1b4e] ${
                        date === todayDate ? "ring-2 ring-purple-500" : ""
                      }`
                }`}
              >
                {date}
                <span className="flex h-1.5 gap-1">
                  {keys.map((key) => (
                    <span
                      key={key}
                      className={`h-1.5 w-1.5 rounded-full ${on ? "bg-white" : HIGHLIGHTS[key].solid}`}
                    />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="mt-4 rounded-[28px] border border-[#eadcff] bg-[#faf7ff] p-5">
        <p className="mb-3 text-lg font-semibold text-[#2d1b4e]">
          {WEEKDAYS[weekdayOf(month, selected)]} {selected} {activityPlan[month].name}
          {selected === todayDate && <span className="ml-2 text-sm text-purple-700">Today</span>}
        </p>
        <DayEntries day={days[selected - 1]} />
      </div>
    </div>
  );
}

export default function Activities() {
  const today = usePlanDay();
  const [pickedMonth, setPickedMonth] = useState(null);
  const [pickedDate, setPickedDate] = useState(null);
  const tabsRef = useRef(null);

  // Opens on the current month during the plan's year, otherwise on January.
  const month = pickedMonth ?? today?.month ?? 0;
  const todayDate = today?.month === month ? today.date : null;
  const { name, theme, summary, days } = activityPlan[month];

  // Keep the chosen month's tab in view. Scrolls the line only, never the page.
  useEffect(() => {
    const line = tabsRef.current;
    const tab = line.children[month];
    line.scrollTo({
      left: tab.offsetLeft - (line.clientWidth - tab.offsetWidth) / 2,
      behavior: pickedMonth === null ? "instant" : "smooth",
    });
  }, [month, pickedMonth]);

  function goTo(i) {
    setPickedMonth(i);
    setPickedDate(null);
  }

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-[#FCFAF7] to-white">
      <div className="mx-auto max-w-[1328px] px-4 sm:px-6">
        <div className="mb-10">
          <span className="inline-flex items-center rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-medium text-purple-600 shadow-sm">
            {planYear} Activity Programme
          </span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#2F2A24] md:text-5xl">
            Days Full of
            <span className="block text-purple-600">Smiles, Music & Memories</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#6B6257] md:text-lg">
            Nirali Patel, our Activities Coordinator, and the team plan something to look forward
            to every day of the year, with drumming every Tuesday morning and a visit from Rosie,
            our pet therapy dog, every other Thursday. Choose a month to see what&apos;s on.
          </p>
        </div>

        {/* Month tabs: one line, with an underline that slides to the chosen month */}
        <MotionConfig reducedMotion="user">
          <div className="relative mb-8 border-b border-[#eadcff]">
            <motion.div
              ref={tabsRef}
              layoutScroll
              className="relative flex gap-7 overflow-x-auto pr-16 [scrollbar-width:none] max-xl:[mask-image:linear-gradient(to_right,black_82%,transparent)] xl:justify-between xl:gap-4 xl:pr-0"
            >
              {activityPlan.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={month === i}
                  onClick={() => goTo(i)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap pb-4 pt-2 text-base font-semibold transition-colors duration-300 ${
                    month === i ? "text-[#7c3aed]" : "text-[#6d5b8c] hover:text-[#2d1b4e]"
                  }`}
                >
                  {item.name}
                  {month === i && (
                    <motion.span
                      layoutId="activity-tab-underline"
                      className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-purple-600"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                </button>
              ))}
            </motion.div>
          </div>
        </MotionConfig>

        <div key={month} className="activity-section">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-600 text-white">
              <HugeiconsIcon icon={MONTH_ICONS[month]} size={28} strokeWidth={1.8} />
            </div>
            <div aria-live="polite">
              <h3 className="text-2xl font-semibold text-[#2d1b4e]">
                {name} {planYear}: {theme}
              </h3>
              <p className="mt-1 text-[#6B6257]">{summary}</p>
            </div>
          </div>

          <FullCalendar month={month} days={days} todayDate={todayDate} />
          <CompactCalendar
            month={month}
            days={days}
            todayDate={todayDate}
            selected={pickedDate ?? todayDate ?? 1}
            onSelect={setPickedDate}
          />
        </div>

        <p className="mt-6 leading-7 text-[#6B6257]">
          We also enjoy gardening, baking, creative activities, sensory sessions, reminiscence and
          quiet one-to-one time. Every activity is adapted to residents&apos; interests, abilities
          and preferences, and joining in is always a choice. Entertainers and dates may change, so
          please check with us before you visit.
        </p>
      </div>
    </section>
  );
}
