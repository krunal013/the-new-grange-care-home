"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  SpamIcon,
} from "@hugeicons/core-free-icons/index";
import BgatContent from "../../../public/assets/images/bgleaves.svg";
import TurnstileCaptcha from "../common/TurnstileCaptcha";
import { BROCHURE_PDF } from "@/lib/site";

const BrochureSection = () => {
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

    const response = await fetch("/api/enquiry", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    formType: "brochure-download",
    fullName: form.name,
    email: form.email,
    turnstileToken,
  }),
});

      const result = await response.json();

if (!response.ok) {
  alert(result.message);
  return;
}

      if (response.ok && result.success) {
        const link = document.createElement("a");
        link.href = BROCHURE_PDF;
        link.download = "The-New-Grange-Finding-a-Care-Home.pdf";
        link.click();

        alert("Thank you! Your brochure download has started.");

        setForm({
          name: "",
          email: "",
        });
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <section className="bg-linear-to-br from-[#7c3aed] to-[#4c1d95] rounded-2xl overflow-hidden mx-5 lg:mx-0">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[580px]">
          {/* LEFT — IMAGE fills fully, no padding */}
          <div className="relative hidden md:block">
            <Image
              src="/assets/IMG/EXT/Home.webp" sizes="(max-width: 767px) 1px, 640px"
              alt="The New Grange dementia care home, Worthing"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>

          {/* RIGHT — CONTENT */}
          <div className="relative flex flex-col justify-between px-10 py-12 text-white overflow-hidden">
            {/* 🌿 Background Image Layer */}
            <Image
              src={BgatContent}
              alt="decorative leaves"
              className="absolute right-0 top-0 h-full w-auto opacity-70 pointer-events-none"
            />

            {/* Optional gradient overlay for blending */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#4c1d95]/40 to-[#4c1d95] pointer-events-none" />

            {/* CONTENT (keep above bg) */}
            <div className="relative z-10">
              <p className="text-purple-300 text-xs font-semibold uppercase tracking-widest mb-3">
                Our Guide for Families
              </p>

              <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-4">
                Finding the Right <br /> Care Home
              </h2>

              <p className="text-purple-200 text-[15px] leading-relaxed mb-7 max-w-sm">
                A practical, reassuring guide to choosing residential and dementia
                care. Read it at your own pace and share it with the family.
              </p>

              <div className="space-y-2 mb-6">
                {[
                  "Types of care and what to look for",
                  "Understanding fees and funding",
                  "A checklist to take on your visits",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-white/90"
                  >
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="relative z-10 rounded-2xl space-y-3 max-w-md"
            >
              <div className="flex flex-col md:flex-row gap-2.5">
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full md:w-1/2 px-4 py-2.5 rounded-full bg-white/15 border border-white/25 text-white placeholder-white/60 outline-none text-sm"
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full md:w-1/2 px-4 py-2.5 rounded-full bg-white/15 border border-white/25 text-white placeholder-white/60 outline-none text-sm"
                />
              </div>
<TurnstileCaptcha
  onVerify={(token) => setTurnstileToken(token)}
/>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-[#6d28d9] py-3 rounded-full font-semibold text-sm hover:scale-[1.02] transition"
              >
                {loading ? "Sending..." : "Download Brochure"}
              </button>

              <p className="text-xs text-white/50 text-left flex gap-1 items-center">
                <HugeiconsIcon icon={SpamIcon} size={15} /> We respect your
                privacy. No spam.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrochureSection;
