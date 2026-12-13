"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight, CalendarDays } from "lucide-react";
import Link from "next/link";
import { BOOK_VISIT_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function LandingMap() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28 px-4 sm:px-6 lg:px-10 bg-white">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-200/30 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-200/30 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-flex items-center rounded-full border border-purple-200 bg-white/70 backdrop-blur-md px-4 py-2 text-sm font-medium text-purple-700 shadow-sm">
            Visit Our Care Home
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-tight text-[#1f1f1f] leading-tight">
            Find Us in Worthing
          </h2>

          <p className="mt-5 text-lg text-[#5f5f5f] leading-relaxed">
            You will find The New Grange on Homefield Road, a short stroll from
            Worthing seafront and close to the main hospital. Wherever you are
            travelling from, there is always a warm welcome and a cup of tea waiting.
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-10 gap-6 items-stretch">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative group h-[520px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-[20px] blur-2xl scale-95 group-hover:scale-100 transition-all duration-500" />

            <div className="relative overflow-hidden rounded-[10px] border border-white/50 bg-white h-full">
              <iframe
                src="https://www.google.com/maps?q=10-16%20Homefield%20Road%2C%20Worthing%2C%20West%20Sussex%20BN11%202HZ&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="group-hover:scale-[1.01] transition-all duration-500"
              ></iframe>

             
            </div>
          </motion.div>

          {/* Right Side Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="relative overflow-hidden rounded-[20px] bg-white h-full p-8 lg:p-10 text-black shadow-lg flex flex-col justify-between">
              {/* Glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-500/10 blur-3xl rounded-full" />

              <div className="relative z-10">
                <span className="inline-flex rounded-full bg-black/10 px-4 py-2 text-sm border border-black/10">
                  Book a Visit
                </span>

                <h3 className="mt-6 text-3xl font-semibold leading-tight">
                  Come and see us. Meet the team.
                </h3>

                {/* <p className="mt-5 text-white/70 leading-relaxed">
                  Discover our peaceful environment, caring team, and welcoming
                  atmosphere designed around comfort, dignity, and wellbeing.
                </p> */}

                {/* Mini Info */}
                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="text-purple-500 mt-1 shrink-0"
                    />
                    <p className="text-sm text-black/75 leading-relaxed">
                      10–16 Homefield Road, Worthing, West Sussex BN11 2HZ. Close to the seafront and Worthing Hospital.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <CalendarDays
                      size={18}
                      className="text-pink-500 mt-1 shrink-0"
                    />
                    <p className="text-sm text-black/75 leading-relaxed">
                      Call{" "}
                      <a href={PHONE_HREF} className="font-semibold text-purple-700 underline">
                        {PHONE_DISPLAY}
                      </a>{" "}
                      to arrange a visit. Walk around, ask anything and see daily life for yourself, with no pressure.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Link
                href={BOOK_VISIT_URL}
                className="relative z-10 mt-10 inline-flex items-center justify-center gap-2 cursor-pointer rounded-full bg-white text-[#1f1f1f] border border-purple-200 active:scale-95 px-6 py-3 font-medium hover:scale-105 transition-all duration-300"
              >
                Book a Visit
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
