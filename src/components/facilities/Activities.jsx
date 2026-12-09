// "use client";

// import { HugeiconsIcon } from "@hugeicons/react";
// import {
//   Yoga02Icon,
//   MusicNote01Icon,
//   PaintBrush02Icon,
//   HairDryerIcon,
//   ChurchIcon,
//   FootballPitchIcon,
//   GameController02Icon,
//   Bus01Icon,
//   GiftIcon,
//   PuzzleIcon,
//   TeaIcon,
//   UserGroupIcon,
//   BookOpen01Icon,
//   BlockGameIcon,
//   SmartPhone01Icon,
//   Plant02Icon,
//   CookBookIcon,
//   ComputerVideoIcon,
//   Leaf01Icon,
//   FavouriteIcon,
// } from "@hugeicons/core-free-icons";

// const activities = [
//   {
//     title: "Seated Exercise & Stretching",
//     desc: "Gentle movements to improve mobility, flexibility and overall well-being.",
//     icon: Yoga02Icon,
//     color: "from-[#E8F5E9] to-[#F6FBF7]",
//     iconBg: "bg-[#7BA05B]",
//     text: "text-[#4F6F39]",
//     border: "border-[#D9E9D5]",
//   },
//   {
//     title: "Live Music & Sing-Along",
//     desc: "Favourite songs and performances that lift spirits and create smiles.",
//     icon: MusicNote01Icon,
//     color: "from-[#FFF0F4] to-[#FFF8FA]",
//     iconBg: "bg-[#D96C8B]",
//     text: "text-[#B14E6B]",
//     border: "border-[#F2D8E1]",
//   },
//   {
//     title: "Arts & Crafts",
//     desc: "Creative sessions that inspire imagination and encourage expression.",
//     icon: PaintBrush02Icon,
//     color: "from-[#EEF5FF] to-[#F8FBFF]",
//     iconBg: "bg-[#4D83C8]",
//     text: "text-[#3568AA]",
//     border: "border-[#D7E5F7]",
//   },
//   {
//     title: "Hairdressing & Pampering",
//     desc: "Relaxing grooming and pamper sessions to feel refreshed and confident.",
//     icon: HairDryerIcon,
//     color: "from-[#F6F0FF] to-[#FCFAFF]",
//     iconBg: "bg-[#8C63C7]",
//     text: "text-[#6C49A5]",
//     border: "border-[#E4D8F5]",
//   },
//   {
//     title: "Church Service & Reflection",
//     desc: "Quiet moments of reflection and uplifting spiritual connection.",
//     icon: ChurchIcon,
//     color: "from-[#FFF4EA] to-[#FFF9F4]",
//     iconBg: "bg-[#E58A2D]",
//     text: "text-[#C36D17]",
//     border: "border-[#F4DFC8]",
//   },
//   {
//     title: "Ball Games & Movement",
//     desc: "Fun and inclusive games that encourage movement and laughter.",
//     icon: FootballPitchIcon,
//     color: "from-[#F0F8EA] to-[#FAFDF8]",
//     iconBg: "bg-[#7AAA3A]",
//     text: "text-[#5D8427]",
//     border: "border-[#DCECCB]",
//   },
//   {
//     title: "Dominoes & Card Games",
//     desc: "Classic games that support thinking, social connection and fun.",
//     icon: GameController02Icon,
//     color: "from-[#FFF0F5] to-[#FFF8FB]",
//     iconBg: "bg-[#D46B93]",
//     text: "text-[#B24F75]",
//     border: "border-[#F0D8E3]",
//   },
//   {
//     title: "Mini Bus Trips & Outings",
//     desc: "Enjoy local trips, fresh air and memorable experiences together.",
//     icon: Bus01Icon,
//     color: "from-[#EEF5FF] to-[#F8FBFF]",
//     iconBg: "bg-[#4F86CA]",
//     text: "text-[#3568AA]",
//     border: "border-[#D8E6F6]",
//   },
//   {
//     title: "Celebrations & Birthdays",
//     desc: "Making special occasions joyful, meaningful and memorable.",
//     icon: GiftIcon,
//     color: "from-[#F6F0FF] to-[#FCFAFF]",
//     iconBg: "bg-[#8A67C9]",
//     text: "text-[#6E4EA7]",
//     border: "border-[#E5DCF5]",
//   },
//   {
//     title: "Puzzles & Brain Games",
//     desc: "Activities designed to stimulate memory and gentle problem solving.",
//     icon: PuzzleIcon,
//     color: "from-[#EEF9FC] to-[#FAFEFF]",
//     iconBg: "bg-[#4FAAC3]",
//     text: "text-[#31839B]",
//     border: "border-[#D7EDF2]",
//   },
//   {
//     title: "Gentle Relaxation & Well-being",
//     desc: "Calming moments including relaxation, breathing and mindfulness.",
//     icon: TeaIcon,
//     color: "from-[#FFF5EA] to-[#FFFBF5]",
//     iconBg: "bg-[#F0A33A]",
//     text: "text-[#CC7D0C]",
//     border: "border-[#F3E0C0]",
//   },
//   {
//     title: "Family Visits & Social Time",
//     desc: "Meaningful moments to connect, chat and spend quality time together.",
//     icon: UserGroupIcon,
//     color: "from-[#F0F8EA] to-[#FBFDF9]",
//     iconBg: "bg-[#7AAA42]",
//     text: "text-[#5D8730]",
//     border: "border-[#DDECCF]",
//   },
//   {
//     title: "Reading & Reminiscence",
//     desc: "Sharing stories, memories and meaningful conversations together.",
//     icon: BookOpen01Icon,
//     color: "from-[#F5F1FF] to-[#FCFBFF]",
//     iconBg: "bg-[#8464C4]",
//     text: "text-[#6547A5]",
//     border: "border-[#E3DCF4]",
//   },
//   {
//     title: "Bingo & Quiz Time",
//     desc: "Interactive games and quizzes that bring fun and engagement.",
//     icon: BlockGameIcon,
//     color: "from-[#FFF7EA] to-[#FFFDF8]",
//     iconBg: "bg-[#E7A126]",
//     text: "text-[#C47C06]",
//     border: "border-[#F3E1BE]",
//   },
//   {
//     title: "Digital Activities",
//     desc: "Interactive technology sessions that inspire curiosity and enjoyment.",
//     icon: SmartPhone01Icon,
//     color: "from-[#EEF5FF] to-[#F9FBFF]",
//     iconBg: "bg-[#4D82C6]",
//     text: "text-[#3566A6]",
//     border: "border-[#D8E4F4]",
//   },
//   {
//     title: "Gardening & Outdoor Time",
//     desc: "Enjoying nature, seasonal flowers and peaceful outdoor moments.",
//     icon: Plant02Icon,
//     color: "from-[#F1F8EB] to-[#FBFDF9]",
//     iconBg: "bg-[#7AA245]",
//     text: "text-[#5A8130]",
//     border: "border-[#DCEACF]",
//   },
//   {
//     title: "Cooking & Baking",
//     desc: "Simple baking and cooking sessions filled with warmth and smiles.",
//     icon: CookBookIcon,
//     color: "from-[#FFF4EA] to-[#FFF9F5]",
//     iconBg: "bg-[#E8933A]",
//     text: "text-[#C56F15]",
//     border: "border-[#F2DEC8]",
//   },
//   {
//     title: "Movies & Documentaries",
//     desc: "Relax and enjoy favourite films and meaningful documentaries together.",
//     icon: ComputerVideoIcon,
//     color: "from-[#F5F1FF] to-[#FCFBFF]",
//     iconBg: "bg-[#8564C7]",
//     text: "text-[#6646A8]",
//     border: "border-[#E3DCF5]",
//   },
//   {
//     title: "Seasonal & Themed Events",
//     desc: "Celebrating special moments, holidays and seasonal traditions.",
//     icon: Leaf01Icon,
//     color: "from-[#F2F8EB] to-[#FCFDF9]",
//     iconBg: "bg-[#7DA947]",
//     text: "text-[#5F8534]",
//     border: "border-[#DDEBCF]",
//   },
//   {
//     title: "Pet Therapy & Animal Visits",
//     desc: "Friendly animal visits that bring comfort, joy and companionship.",
//     icon: FavouriteIcon,
//     color: "from-[#FFF0F4] to-[#FFF8FA]",
//     iconBg: "bg-[#DA6B8E]",
//     text: "text-[#B45071]",
//     border: "border-[#F1D8E2]",
//   },
// ];

// export default function Activities() {
//   return (
//     <section className="relative py-20 overflow-hidden bg-[#FCFAF7]">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Heading */}
//         <div className="text-center max-w-3xl mx-auto mb-14">
//           <span className="inline-flex items-center rounded-full border border-[#E7DED2] bg-white px-4 py-2 text-sm font-medium text-[#8B6E54] shadow-sm">
//             Daily Life at Hatley Court Haven
//           </span>

//           <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-[#2F2A24] leading-tight">
//             Meaningful Activities &
//             <span className="block text-[#8B6E54]">
//               Enriching Daily Experiences
//             </span>
//           </h2>

//           <p className="mt-5 text-base md:text-lg leading-8 text-[#6B6257]">
//             Every resident deserves comfort, companionship and joyful moments.
//             Our thoughtfully planned activities encourage connection, confidence
//             and well-being in a warm and supportive environment.
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
//           {activities.map((item, index) => (
//             <div
//               key={index}
//               className={`group relative overflow-hidden rounded-[28px] border ${item.border} bg-gradient-to-br ${item.color} p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]`}
//             >
//               {/* Glow */}
//               <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/30 blur-3xl opacity-70 group-hover:scale-125 transition-all duration-700" />

//               {/* Icon */}
//               <div
//                 className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${item.iconBg} shadow-lg shadow-black/5`}
//               >
//                 <HugeiconsIcon
//                   icon={item.icon}
//                   size={28}
//                   color="white"
//                   strokeWidth={1.8}
//                 />
//               </div>

//               {/* Content */}
//               <div className="relative mt-6">
//                 <h3
//                   className={`text-xl font-semibold leading-snug ${item.text}`}
//                 >
//                   {item.title}
//                 </h3>

//                 <p className="mt-3 text-[15px] leading-7 text-[#665F57]">
//                   {item.desc}
//                 </p>
//               </div>

//               {/* Bottom line */}
//               {/* <div className="relative mt-6 h-[1px] w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" /> */}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Yoga02Icon,
  MusicNote01Icon,
  PaintBrush02Icon,
  FootballPitchIcon,
  Bus01Icon,
  PuzzleIcon,
  TeaIcon,
  UserGroupIcon,
  FavouriteIcon,
} from "@hugeicons/core-free-icons";

const activities = [
  {
    title: "Gentle Exercise",
    desc: "Light, seated exercise sessions that help residents stay mobile, flexible and full of energy.",
    icon: Yoga02Icon,
    color: "from-[#E8F5E9] to-[#F6FBF7]",
    iconBg: "bg-[#7BA05B]",
    text: "text-[#4F6F39]",
    border: "border-[#D9E9D5]",
  },
  {
    title: "Visiting Entertainers",
    desc: "Singers and performers visit regularly, and it is lovely to see residents join in with singing and dancing.",
    icon: MusicNote01Icon,
    color: "from-[#FFF0F4] to-[#FFF8FA]",
    iconBg: "bg-[#D96C8B]",
    text: "text-[#B14E6B]",
    border: "border-[#F2D8E1]",
  },
  {
    title: "Arts & Crafts",
    desc: "Relaxed, creative sessions where residents can paint, make and chat, with no pressure to be perfect.",
    icon: PaintBrush02Icon,
    color: "from-[#EEF5FF] to-[#F8FBFF]",
    iconBg: "bg-[#4D83C8]",
    text: "text-[#3568AA]",
    border: "border-[#D7E5F7]",
  },
  {
    title: "Reminiscence Sessions",
    desc: "Familiar objects in our reminiscence room spark happy memories, stories and wonderful conversations.",
    icon: FootballPitchIcon,
    color: "from-[#F0F8EA] to-[#FAFDF8]",
    iconBg: "bg-[#7AAA3A]",
    text: "text-[#5D8427]",
    border: "border-[#DCECCB]",
  },
  {
    title: "TNG On Tour",
    desc: "Days out on our own minibus to Amberley Museum, Swanbourne Lake, Shoreham Airport and Brighton.",
    icon: Bus01Icon,
    color: "from-[#EEF5FF] to-[#F8FBFF]",
    iconBg: "bg-[#4F86CA]",
    text: "text-[#3568AA]",
    border: "border-[#D8E6F6]",
  },
  {
    title: "Social Activities",
    desc: "Games, quizzes and friendly get-togethers that build companionship and bring plenty of laughter.",
    icon: PuzzleIcon,
    color: "from-[#EEF9FC] to-[#FAFEFF]",
    iconBg: "bg-[#4FAAC3]",
    text: "text-[#31839B]",
    border: "border-[#D7EDF2]",
  },
  {
    title: "Outdoor Time",
    desc: "Fresh air, flowers and sunshine in our secure garden, with activities on the decking when the weather is kind.",
    icon: TeaIcon,
    color: "from-[#FFF5EA] to-[#FFFBF5]",
    iconBg: "bg-[#F0A33A]",
    text: "text-[#CC7D0C]",
    border: "border-[#F3E0C0]",
  },
  {
    title: "Hair Salon & Pampering",
    desc: "Visits to our in-house salon with professional stylists help residents look and feel their best.",
    icon: UserGroupIcon,
    color: "from-[#F0F8EA] to-[#FBFDF9]",
    iconBg: "bg-[#7AAA42]",
    text: "text-[#5D8730]",
    border: "border-[#DDECCF]",
  },
  {
    title: "Birthday Celebrations",
    desc: "Every birthday is celebrated with cake, friends and family, because each resident deserves to feel special.",
    icon: PuzzleIcon,
    color: "from-[#F5F1FF] to-[#FCFBFF]",
    iconBg: "bg-[#8464C4]",
    text: "text-[#6547A5]",
    border: "border-[#E3DCF4]",
  },
  {
    title: "Special Events",
    desc: "We celebrate the big occasions throughout the year together, from seasonal festivities to national events.",
    icon: UserGroupIcon,
    color: "from-[#FFF7EA] to-[#FFFDF8]",
    iconBg: "bg-[#E7A126]",
    text: "text-[#C47C06]",
    border: "border-[#F3E1BE]",
  },
  {
    title: "Family Time",
    desc: "Families are always welcome to join in, stay for a meal or simply sit together in the quiet lounge or garden.",
    icon: UserGroupIcon,
    color: "from-[#EEF5FF] to-[#F9FBFF]",
    iconBg: "bg-[#4D82C6]",
    text: "text-[#3566A6]",
    border: "border-[#D8E4F4]",
  },
  {
    title: "Garden Parties & BBQs",
    desc: "Summer garden parties and BBQs that bring residents, families and staff together for sunshine and good food.",
    icon: FavouriteIcon,
    color: "from-[#FFF0F4] to-[#FFF8FA]",
    iconBg: "bg-[#DA6B8E]",
    text: "text-[#B45071]",
    border: "border-[#F1D8E2]",
  },
  {
    title: "Singing & Music",
    desc: "Favourite songs from years gone by that lift spirits, stir memories and bring everyone together.",
    icon: MusicNote01Icon,
    color: "from-[#F6F0FF] to-[#FCFAFF]",
    iconBg: "bg-[#8A67C9]",
    text: "text-[#6E4EA7]",
    border: "border-[#E5DCF5]",
  },
];

export default function Activities() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-white via-[#FCFAF7] to-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        <div className="text-left max-w-7xl mb-10">
          <span className="inline-flex items-center rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-medium text-purple-600 shadow-sm">
            Daily Life at The New Grange
          </span>

          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-[#2F2A24] leading-tight">
            Days Full of
            <span className="block text-purple-600">
              Smiles, Music & Memories
            </span>
          </h2>

          <p className="mt-5 text-base md:text-lg leading-8 text-[#6B6257]">
            Jennie, our Activities Coordinator, plans a varied weekly programme so
            there is always something to look forward to. Whether it is a sing-along, a
            BBQ or a day out on the minibus, we keep residents engaged, interested and smiling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {activities.map((item, index) => (
            <div
              key={index}
              className={`group relative min-h-[270px] h-full overflow-hidden rounded-[28px] border ${item.border} bg-gradient-to-br ${item.color} p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]`}
            >
              {/* Decorative Glow */}
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/30 blur-3xl opacity-80 group-hover:scale-125 transition-all duration-700" />

              {/* Large Background Icon */}
              <div className="absolute -bottom-5 -right-5 opacity-[0.02] group-hover:opacity-[0.1] transition-all duration-500">
                <HugeiconsIcon
                  icon={item.icon}
                  size={140}
                  className={item.text}
                  strokeWidth={1.2}
                />
              </div>

              {/* Top Icon */}
              <div
                className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ${item.iconBg} shadow-lg shadow-black/5`}
              >
                <HugeiconsIcon
                  icon={item.icon}
                  size={28}
                  color="white"
                  strokeWidth={1.8}
                />
              </div>

              {/* Content */}
              <div className="relative z-10 mt-6 flex flex-col h-[calc(100%-80px)]">
                <h3
                  className={`text-xl font-semibold leading-snug ${item.text}`}
                >
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-7 text-[#665F57]">
                  {item.desc}
                </p>

                <div className="mt-auto pt-6">
                   {/* <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" /> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
