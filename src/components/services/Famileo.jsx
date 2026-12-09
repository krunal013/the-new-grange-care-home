"use client";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  MessageCircleHeart,
  Newspaper,
  ImagePlus,
} from "lucide-react";
import Image from "next/image";
// import Video from "../../../public/assets/video/Famileo.mp4"
import Floatingimage from "../../../public/assets/images/social_bg.jpg";

const cards = [
  {
    icon: <ImagePlus size={20} />,
    title: "Share Precious Memories",
    desc: "Send photographs, updates, and special moments directly to your loved one.",
  },
  {
    icon: <Newspaper size={20} />,
    title: "Personal Family Gazette",
    desc: "Messages and photos are transformed into a printed family gazette residents can enjoy.",
  },
  {
    icon: <MessageCircleHeart size={20} />,
    title: "Meaningful Connections",
    desc: "Helping residents stay emotionally connected with family and friends.",
  },
];

export default function Famileo() {
  return (
    <section className="relative bg-linear-to-b from-white to-purple-50 py-0 md:py-10 overflow-hidden">
      {/* Background Elements */}
      {/* <div className="absolute top-0 left-0 w-72 h-72 bg-[#e8d9ff]/40 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#dbeafe]/40 blur-3xl rounded-full"></div> */}

      <div className="max-w-7xl mx-auto px-6 md:px-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 bg-white border border-[#ede9fe] px-4 py-2 rounded-full text-sm text-[#7c3aed] font-medium shadow-sm">
              <HeartHandshake size={16} />
              Family Connection & Reassurance
            </span>

            <h2 className="mt-6 text-4xl md:text-4xl font-semibold leading-tight text-[#2f2f2f]">
              Staying Close, <br />
              Even From Afar with{" "}
              <span className="text-[#7c3aed]">Famileo</span>
            </h2>

            <div className="mt-8 space-y-5">
              <p className="text-[#5f5f5f] text-lg leading-relaxed">
                At The New Grange, <strong>Famileo</strong> platform helps residents stay connected with the people who matter most, making it easier for families to share everyday moments, memories, photographs, and messages.
              </p>

              <p className="text-[#5f5f5f] leading-relaxed">
                Family members can send updates through the Famileo app or website, which are transformed into a personalised family gazette that residents can read, enjoy, and treasure.
              </p>

              <p className="text-[#5f5f5f] leading-relaxed">
                By encouraging regular communication and meaningful family involvement, Famileo helps strengthen connections, support emotional wellbeing, and bring comfort to residents living with dementia every day.
              </p>
            </div>

            {/* Mini Cards */}
            <div className="grid sm:grid-cols-3 gap-4 mt-10">
              {cards.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="relative bg-white rounded-3xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[#7c3aed]/5 rounded-full blur-2xl"></div>

                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-2xl bg-[#7c3aed]/10 text-[#7c3aed] flex items-center justify-center mb-4">
                      {item.icon}
                    </div>

                    <h4 className="font-semibold text-[#2f2f2f] text-sm mb-2">
                      {item.title}
                    </h4>

                    <p className="text-xs leading-relaxed text-[#666]">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT IMAGE LAYOUT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Video */}
            <div className="relative rounded-[40px] overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.12)]">
              <video
                src="/assets/video/Famileo.mp4"
                className="w-full h-[620px] object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              ></video>

              {/* Overlay */}
              <div className="absolute w-fit bottom-6 left-6 right-6 bg-white/55 backdrop-blur-xl rounded-3xl p-5 shadow-lg border border-white/40">
                <p className="text-sm text-[#7c3aed] font-medium mb-1">
                  Connected Families
                </p>

                <h3 className="text-2xl font-semibold text-[#2f2f2f]">
                  Family Connections That Matter
                </h3>

                {/* <p className="mt-2 text-sm text-[#666] leading-relaxed">
                  Bringing reassurance, comfort, and happiness through regular
                  family communication.
                </p> */}
              </div>
            </div>

            {/* Floating Image */}
            {/* Hidden on small + medium screens */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden lg:block absolute -bottom-20 -right-14 w-[220px]"
            >
              <div className="bg-white p-3 rounded-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] rotate-[6deg]">
                <div className="relative w-full h-[240px] overflow-hidden rounded-[22px]">
                  <Image
                    src={Floatingimage}
                    alt="Family Gazette"
                    fill
                    className="object-cover"
                    sizes="220px"
                    quality={90}
                    placeholder="blur"
                  />
                </div>

                <div className="pt-4 px-2 pb-2">
                  <h4 className="font-semibold text-[#2f2f2f]">
                    Personal Family Gazette
                  </h4>

                  <p className="text-sm text-[#666] mt-1 leading-relaxed">
                    Messages and photos transformed into beautiful keepsakes for
                    residents.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
