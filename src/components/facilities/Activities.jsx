"use client";

import { useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Archive02Icon,
  Baby01Icon,
  BalloonsIcon,
  BbqGrillIcon,
  BirthdayCakeIcon,
  BubbleChatIcon,
  Bus01Icon,
  Calendar03Icon,
  CardiganIcon,
  DiceIcon,
  DrumIcon,
  FireworksIcon,
  FlowerIcon,
  GiftCardIcon,
  GiftIcon,
  HairDryerIcon,
  HandHeartIcon,
  HeartHandshakeIcon,
  HorseHeadIcon,
  LaurelWreath01Icon,
  Mic01Icon,
  MusicNote03Icon,
  MusicNoteSquare01Icon,
  PaintBoardIcon,
  ScissorIcon,
  PartyIcon,
  PencilIcon,
  PieIcon,
  PineTreeIcon,
  PopcornIcon,
  PuzzleIcon,
  SnowIcon,
  Sun01Icon,
  Tablet01Icon,
  TowelsIcon,
  UserGroupIcon,
  Yoga02Icon,
} from "@hugeicons/core-free-icons";
import { activityPlan, planMonth } from "@/components/Data/activityPlan";

const THEMES = {
  green: {
    color: "from-[#F0F8EA] to-[#FBFDF9]",
    iconBg: "bg-[#7AAA42]",
    text: "text-[#4F7326]",
    border: "border-[#DDECCF]",
  },
  rose: {
    color: "from-[#FFF0F4] to-[#FFF8FA]",
    iconBg: "bg-[#D96C8B]",
    text: "text-[#B14E6B]",
    border: "border-[#F2D8E1]",
  },
  blue: {
    color: "from-[#EEF5FF] to-[#F8FBFF]",
    iconBg: "bg-[#4D83C8]",
    text: "text-[#3568AA]",
    border: "border-[#D7E5F7]",
  },
  purple: {
    color: "from-[#F6F0FF] to-[#FCFAFF]",
    iconBg: "bg-[#8A67C9]",
    text: "text-[#6E4EA7]",
    border: "border-[#E5DCF5]",
  },
  amber: {
    color: "from-[#FFF5EA] to-[#FFFBF5]",
    iconBg: "bg-[#E58A2D]",
    text: "text-[#A85B0E]",
    border: "border-[#F3E0C0]",
  },
  teal: {
    color: "from-[#EEF9FC] to-[#FAFEFF]",
    iconBg: "bg-[#4FAAC3]",
    text: "text-[#2B7489]",
    border: "border-[#D7EDF2]",
  },
};
const THEME_ORDER = Object.values(THEMES);

const sections = [
  {
    title: "Music & Entertainment",
    desc: "Live music, visiting singers and dancing, with everyone welcome to join in.",
    activities: [
      {
        title: "Drumming with Dom",
        desc: "A lively weekly session where everyone can keep the beat and make music together.",
        icon: DrumIcon,
      },
      {
        title: "Live Singers",
        desc: "Emily, Lilly, Ryan and Retro Ralph visit to sing favourite songs residents know and love.",
        icon: Mic01Icon,
      },
      {
        title: "Sarah Plays the Violin",
        desc: "An afternoon of live violin music to sit back and enjoy.",
        icon: MusicNote03Icon,
      },
      {
        title: "Ballroom Dancing",
        desc: "Residents love to watch, clap along and take to the floor themselves.",
        icon: MusicNoteSquare01Icon,
      },
    ],
  },
  {
    title: "Christmas Celebrations",
    desc: "The big moments of the season, shared together.",
    activities: [
      {
        title: "Residents' Christmas Party",
        desc: "Music, laughter and good company at our residents' own Christmas party.",
        icon: PartyIcon,
      },
      {
        title: "Carols & Festive Films",
        desc: "Christmas films, carols and a warming cup of hot chocolate on Christmas Eve.",
        icon: PopcornIcon,
      },
      {
        title: "Christmas Day Celebration",
        desc: "A special day of festive cheer together at The New Grange.",
        icon: PineTreeIcon,
      },
      {
        title: "New Year's Eve Countdown",
        desc: "Counting down to the new year and looking back on happy memories.",
        icon: FireworksIcon,
      },
    ],
  },
  {
    title: "Crafts & Baking",
    desc: "Creative, hands-on sessions with no pressure to be perfect.",
    activities: [
      {
        title: "Christmas Cards & Baubles",
        desc: "Making cards and decorating baubles for the festive season.",
        icon: GiftCardIcon,
      },
      {
        title: "Wreath Making",
        desc: "Festive wreaths, from colourful pom poms to traditional greenery.",
        icon: LaurelWreath01Icon,
      },
      {
        title: "Paper Snowflakes",
        desc: "Folding and cutting paper snowflakes to decorate the home.",
        icon: SnowIcon,
      },
      {
        title: "Weaving",
        desc: "Gentle, rhythmic weaving, including our own Christmas stockings.",
        icon: CardiganIcon,
      },
      {
        title: "Christmas Crafts",
        desc: "Relaxed sessions to make something festive and chat along the way.",
        icon: ScissorIcon,
      },
      {
        title: "Festive Colouring",
        desc: "A calm afternoon of colouring with a Christmas theme.",
        icon: PencilIcon,
      },
      {
        title: "Wrapping Christmas Boxes",
        desc: "Paper, ribbon and bows: a familiar festive job enjoyed together.",
        icon: GiftIcon,
      },
      {
        title: "Making Mince Pies",
        desc: "Baking a Christmas favourite, with all the smells that bring back memories.",
        icon: PieIcon,
      },
    ],
  },
  {
    title: "Games & Puzzles",
    desc: "Friendly fun that keeps minds active and brings plenty of laughter.",
    activities: [
      {
        title: "Board Games",
        desc: "Classic board games, Giant Snakes & Ladders and a Boxing Day games morning.",
        icon: DiceIcon,
      },
      {
        title: "Balloon Games",
        desc: "Light, playful movement that everyone can enjoy from their chair.",
        icon: BalloonsIcon,
      },
      {
        title: "Quizzes & Word Puzzles",
        desc: "ABC quizzes and word puzzles to enjoy together or at your own pace.",
        icon: PuzzleIcon,
      },
      {
        title: "Digital Tablet",
        desc: "Games, music and pictures to explore on our digital tablet.",
        icon: Tablet01Icon,
      },
    ],
  },
  {
    title: "Animals & Comfort",
    desc: "Gentle visits and quiet moments that bring comfort and conversation.",
    activities: [
      {
        title: "Digby the Pony",
        desc: "A visit from Digby, always a favourite for a stroke and a smile.",
        icon: HorseHeadIcon,
      },
      {
        title: "Rosie Pet Therapy",
        desc: "Time with Rosie, our visiting therapy dog, for company and comfort.",
        icon: HeartHandshakeIcon,
      },
      {
        title: "Reborn Babies",
        desc: "Lifelike baby dolls to hold and care for, which many people find soothing.",
        icon: Baby01Icon,
      },
      {
        title: "Reminiscence Boxes",
        desc: "Familiar objects that spark happy memories and lovely conversations.",
        icon: Archive02Icon,
      },
    ],
  },
  {
    title: "Pampering & Everyday Life",
    desc: "Familiar routines and a little treat.",
    activities: [
      {
        title: "Manicures",
        desc: "Relaxed pampering with a choice of colours and time to chat.",
        icon: HandHeartIcon,
      },
      {
        title: "Hairdresser",
        desc: "A visit to our in-house salon to look and feel your best.",
        icon: HairDryerIcon,
      },
      {
        title: "Household Tasks",
        desc: "Familiar jobs such as towel folding that bring purpose and satisfaction.",
        icon: TowelsIcon,
      },
      {
        title: "Christmas Traditions",
        desc: "Talking about Christmas stockings and the traditions we grew up with.",
        icon: BubbleChatIcon,
      },
    ],
  },
  {
    title: "All Year Round",
    desc: "What residents enjoy throughout the year.",
    activities: [
      {
        title: "TNG On Tour",
        desc: "Days out on our own minibus to Amberley Museum, Swanbourne Lake, Shoreham Airport and Brighton.",
        icon: Bus01Icon,
      },
      {
        title: "Gentle Exercise",
        desc: "Light, seated exercise sessions that help residents stay mobile and full of energy.",
        icon: Yoga02Icon,
      },
      {
        title: "Arts & Crafts",
        desc: "Relaxed, creative sessions where residents can paint, make and chat.",
        icon: PaintBoardIcon,
      },
      {
        title: "Flower Arranging",
        desc: "A gentle, creative activity with colour and scent.",
        icon: FlowerIcon,
      },
      {
        title: "Outdoor Time",
        desc: "Fresh air, flowers and sunshine in our secure garden and on the decking.",
        icon: Sun01Icon,
      },
      {
        title: "Birthday Celebrations",
        desc: "Every birthday is celebrated with cake, friends and family.",
        icon: BirthdayCakeIcon,
      },
      {
        title: "Garden Parties & BBQs",
        desc: "Summer get-togethers for residents, families and staff.",
        icon: BbqGrillIcon,
      },
      {
        title: "Family Time",
        desc: "Families are always welcome to join in, stay for a meal or sit together in the garden.",
        icon: UserGroupIcon,
      },
    ],
  },
];

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const weekdayOf = (date) =>
  new Date(Date.UTC(planMonth.year, planMonth.month - 1, date)).getUTCDay();

function ActivityCard({ item, theme }) {
  return (
    <div
      className={`group relative flex min-h-[270px] flex-col overflow-hidden rounded-[28px] border ${theme.border} bg-gradient-to-br ${theme.color} p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]`}
    >
      {/* Large Background Icon */}
      <div className="absolute -bottom-5 -right-5 opacity-[0.02] transition-all duration-500 group-hover:opacity-[0.1]">
        <HugeiconsIcon icon={item.icon} size={140} className={theme.text} strokeWidth={1.2} />
      </div>

      <div
        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ${theme.iconBg} shadow-lg shadow-black/5`}
      >
        <HugeiconsIcon icon={item.icon} size={28} color="white" strokeWidth={1.8} />
      </div>

      <h4 className={`relative z-10 mt-6 text-xl font-semibold leading-snug ${theme.text}`}>
        {item.title}
      </h4>
      <p className="relative z-10 mt-3 text-[15px] leading-7 text-[#665F57]">{item.desc}</p>
    </div>
  );
}

function PlanEntry({ label, entry, className }) {
  if (!entry) return null;
  return (
    <div className="mt-3">
      <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${className}`}>{label}</span>
      <p className="mt-1.5 text-sm leading-snug text-[#3d315b]">{entry}</p>
    </div>
  );
}

function MonthPlan() {
  return (
    <div className="mt-6 rounded-[28px] border border-[#eadcff] bg-[#faf7ff] p-4 sm:p-6">
      <div className="hidden grid-cols-7 gap-3 pb-3 text-center text-sm font-semibold text-[#7c3aed] xl:grid">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
        {activityPlan.map(({ date, am, pm }, i) => (
          <li
            key={date}
            // On wide screens the first day starts under its own weekday.
            style={i === 0 ? { "--start": weekdayOf(date) + 1 } : undefined}
            className={`rounded-2xl border border-[#eadcff] bg-white p-4 xl:p-3 ${
              i === 0 ? "xl:col-start-[var(--start)]" : ""
            }`}
          >
            <p className="font-semibold text-[#2d1b4e]">
              <span className="text-xl">{date}</span>
              <span className="ml-2 text-sm text-[#6d5b8c] xl:sr-only">
                {WEEKDAYS[weekdayOf(date)]}
              </span>
            </p>
            <PlanEntry label="AM" entry={am} className="bg-[#FFF3C4] text-[#7A5200]" />
            <PlanEntry label="PM" entry={pm} className="bg-[#FCE1EC] text-[#9D2F5C]" />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Activities() {
  const [active, setActive] = useState(0);
  const [showPlan, setShowPlan] = useState(false);
  const tabsRef = useRef(null);

  function goTo(i) {
    setActive(i);

    // Centre the tab in the line. Scrolls the line only, never the page.
    const line = tabsRef.current;
    const tab = line.children[i];
    line.scrollTo({
      left: tab.offsetLeft - (line.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-[#FCFAF7] to-white">
      <div className="mx-auto max-w-[1328px] px-4 sm:px-6">
        <div className="mb-10">
          <span className="inline-flex items-center rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-medium text-purple-600 shadow-sm">
            {planMonth.name} {planMonth.year} Activity Plan
          </span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#2F2A24] md:text-5xl">
            Days Full of
            <span className="block text-purple-600">Smiles, Music & Memories</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#6B6257] md:text-lg">
            Nirali Patel, our Activities Coordinator, and the team bring something to look
            forward to every day. Join us for a month of fun, creativity and festive
            activities at The New Grange.
          </p>
        </div>

        {/* Section tabs: one line, with an underline that slides to the chosen tab */}
        <MotionConfig reducedMotion="user">
          <div className="relative mb-8 border-b border-[#eadcff]">
            <motion.div
              ref={tabsRef}
              layoutScroll
              className="relative flex gap-7 overflow-x-auto pr-16 [scrollbar-width:none] max-xl:[mask-image:linear-gradient(to_right,black_82%,transparent)] xl:justify-between xl:gap-4 xl:pr-0"
            >
              {sections.map((section, i) => (
                <button
                  key={section.title}
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => goTo(i)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap pb-4 pt-2 text-base font-semibold transition-colors duration-300 ${
                    active === i ? "text-[#7c3aed]" : "text-[#6d5b8c] hover:text-[#2d1b4e]"
                  }`}
                >
                  {section.title}
                  {active === i && (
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

        <div key={active} aria-live="polite" className="activity-section mb-6">
          <h3 className="text-2xl font-semibold text-[#2d1b4e]">{sections[active].title}</h3>
          <p className="mt-2 text-[#6B6257]">{sections[active].desc}</p>
        </div>

        {/* Every section stays in the page for search engines; only one is shown */}
        {sections.map((section, i) => (
          <div
            key={section.title}
            role="group"
            aria-label={section.title}
            hidden={active !== i}
            className="activity-section"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {section.activities.map((item, n) => (
                <ActivityCard
                  key={item.title}
                  item={item}
                  theme={THEME_ORDER[(i + n) % THEME_ORDER.length]}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Day-by-day plan */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[28px] border border-[#eadcff] bg-[#faf7ff] px-5 py-6 sm:px-7 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 min-w-[56px] items-center justify-center rounded-2xl border border-purple-200 bg-white">
              <HugeiconsIcon size={30} icon={Calendar03Icon} />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#2d1b4e]">
                What&apos;s On in {planMonth.name}
              </h3>
              <p className="mt-2 text-sm text-[#6d5b8c] sm:text-base">
                See the full plan, morning and afternoon, for every day of the month.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-expanded={showPlan}
            onClick={() => setShowPlan((v) => !v)}
            className="shrink-0 cursor-pointer rounded-full bg-purple-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-[2px] hover:shadow-lg"
          >
            {showPlan ? "Hide Full Plan" : "View Full Plan"}
          </button>
        </div>
        {showPlan && <MonthPlan />}
      </div>
    </section>
  );
}
