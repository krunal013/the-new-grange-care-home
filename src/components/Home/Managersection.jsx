import React from "react";
import Image from "next/image";
import ManagerImage from "../../../public/assets/IMG/PEOPLE/Emma.webp";
import Link from "next/link";

function Managersection() {
  return (
    <section className="w-full bg-[#f8f7fb] py-10 lg:py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* LEFT - IMAGE */}
          <div className="relative w-full h-[420px] rounded-2xl overflow-hidden shadow-md">
            <Image
              src={ManagerImage} sizes="(max-width: 1023px) 100vw, 620px"
              alt="Emma Ronney, Registered Manager at The New Grange"
              fill
              className="object-cover"
            />
          </div>

          {/* RIGHT - CONTENT */}
          <div>
            <p className="text-sm uppercase tracking-widest text-purple-500 mb-2">
              Meet Our Registered Manager
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-snug">
              Emma Ronney
            </h2>

            <p className="text-gray-600 mt-4 text-xl leading-relaxed">
              Emma has been part of The New Grange since 2011, and in that time she has helped build the warm, family-like home it is today. She knows our residents by name, by story and by the little things that make them smile, and she leads a team that cares for one another as much as for the people who live here.
            </p>

            <p className="text-gray-600 mt-3 text-xl leading-relaxed">
              For families, Emma is a familiar, reassuring presence. Whether you are taking the first steps towards care or simply want to talk something through, her door is always open, and she will take the time to understand your loved one and what matters most to you.
            </p>

            {/* CTA */}
            <div className="mt-6">
              <Link href="/contact-us" className="bg-gradient-to-r from-purple-600 to-purple-500 text-white px-6 py-3 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition">
                Speak to Emma
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Managersection;
