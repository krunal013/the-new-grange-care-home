'use client'
import React, { useState } from "react";
import { Call02Icon, FavouriteIcon, InLoveIcon, Navigation03Icon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import TurnstileCaptcha from "../common/TurnstileCaptcha";

const ContactForm = () => {
  const [timeline, setTimeline] = useState("");
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    residentName: "",
    careType: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
  ...formData,
  formType: "contact-page",
  moveInTime: timeline,
  turnstileToken,
}),
});

     const result = await response.json();

if (!response.ok) {
  alert(result.message);
  return;
}

if (!response.ok) {
  alert(result.message);
  return;
}

      if (result.success) {
        alert("Thank you! Your enquiry has been sent.");

        setFormData({
          fullName: "",
          email: "",
          phone: "",
          residentName: "",
          careType: "",
          message: "",
          turnstileToken,
        });

        setTimeline("");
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
    <section className="relative py-16 md:py-20 overflow-hidden pt-20">

      {/* Background Image */}
      <Image
        src="/assets/IMG/EXT/Home2.webp"
        alt="Contact Background"
        fill
        priority
        className="object-cover z-0"
      />

      {/* White Overlay */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl pt-20 lg:pt-30 mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight mb-6">
            Let's Find <br /> the <span className="text-purple-500">Right Care</span>,
            <br />
            <span className="flex items-center gap-3">
              Together
              <HugeiconsIcon className="rotate-2" size={50} icon={InLoveIcon} />
            </span>
          </span>

          <p className="text-gray-600 text-base md:text-lg max-w-md mb-8">
            Choosing care for someone you love can feel overwhelming, and you do not have to work it out alone. Whether you want to arrange a visit, ask about bed availability (which changes daily) or simply talk things through, Emma, Jeron and Tracey are here to help.
          </p>

          <div className="hidden md:flex flex-col gap-4 mt-10">

            {/* CALL BUTTON */}
            <a
              href="tel:+441903213693"
              className="group flex items-center gap-4 bg-white border border-gray-200 hover:border-purple-400 px-6 py-4 rounded-full transition-all duration-200"
            >
              <div className="bg-purple-100 text-purple-600 p-3 rounded-full">
                <HugeiconsIcon icon={Call02Icon} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Call Us</p>
                <p className="text-base font-medium text-gray-900 group-hover:text-purple-600">
                  01903 213 693
                </p>
              </div>
            </a>

            {/* EMAIL BUTTON */}
            <a
              href="mailto:admin@thenewgrange-dementiacarehome.co.uk"
              className="group flex items-center gap-4 bg-white border border-gray-200 hover:border-purple-400 px-6 py-4 rounded-full transition-all duration-200"
            >
              <div className="bg-purple-100 text-purple-600 p-3 rounded-full">
                <HugeiconsIcon size={28} icon={FavouriteIcon} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email Us</p>
                <p className="text-base font-medium text-gray-900 group-hover:text-purple-600 break-all">
                  admin@thenewgrange-dementiacarehome.co.uk
                </p>
              </div>
            </a>

          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border border-white/50">

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div className="relative">
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder=" "
                className="peer w-full bg-gray-50/80 border border-gray-200 rounded-2xl px-5 pt-6 pb-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all placeholder-transparent"
              />
              <label
                htmlFor="fullName"
                className="absolute left-5 top-2 text-xs text-purple-500 font-medium transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-purple-500"
              >
                Your Full Name*
              </label>
            </div>

            {/* Email + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=" "
                  className="peer w-full bg-gray-50/80 border border-gray-200 rounded-2xl px-5 pt-6 pb-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all placeholder-transparent"
                />
                <label
                  htmlFor="email"
                  className="absolute left-5 top-2 text-xs text-purple-500 font-medium transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-purple-500"
                >
                  Email Address*
                </label>
              </div>

              <div className="relative">
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder=" "
                  className="peer w-full bg-gray-50/80 border border-gray-200 rounded-2xl px-5 pt-6 pb-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all placeholder-transparent"
                />
                <label
                  htmlFor="phone"
                  className="absolute left-5 top-2 text-xs text-purple-500 font-medium transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-purple-500"
                >
                  Contact Number
                </label>
              </div>
            </div>

            {/* Resident Name + Care Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input
                  type="text"
                  id="residentName"
                  name="residentName"
                  value={formData.residentName}
                  onChange={handleChange}
                  placeholder=" "
                  className="peer w-full bg-gray-50/80 border border-gray-200 rounded-2xl px-5 pt-6 pb-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all placeholder-transparent"
                />
                <label
                  htmlFor="residentName"
                  className="absolute left-5 top-2 text-xs text-purple-500 font-medium transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-purple-500"
                >
                  Resident's Name
                </label>
              </div>

              <div className="relative">
                <select
                  id="careType"
                  name="careType"
                  value={formData.careType}
                  onChange={handleChange}
                  className="peer w-full bg-gray-50/80 border border-gray-200 rounded-2xl px-5 pt-6 pb-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all appearance-none cursor-pointer"
                >
                  <option value=""> </option>
                  <option value="Dementia Care">Dementia Care</option>
                  <option value="Residential Care">Residential Care</option>
                  <option value="Respite Care">Respite Care</option>
                  <option value="Not Sure Yet">Not Sure Yet</option>
                </select>
                <label
                  htmlFor="careType"
                  className="absolute left-5 top-2 text-xs text-purple-500 font-medium pointer-events-none"
                >
                  Type of Care Needed*
                </label>
                {/* Custom chevron */}
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Timeline pills */}
            <div>
              <p className="text-xs text-purple-500 font-medium mb-3">When are you looking to move?*</p>
              <div className="flex flex-wrap gap-2">
                {["Immediately", "Within 1 Month", "1–3 Months", "Just Exploring"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setTimeline(item)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                      timeline === item
                        ? "bg-purple-500 text-white border-purple-500 shadow-md shadow-purple-200"
                        : "bg-gray-50/80 border-gray-200 text-gray-600 hover:border-purple-300 hover:text-purple-500"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows="3"
                placeholder=" "
                value={formData.message}
                onChange={handleChange}
                className="peer w-full bg-gray-50/80 border border-gray-200 rounded-2xl px-5 pt-6 pb-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all resize-none placeholder-transparent"
              />
              <label
                htmlFor="message"
                className="absolute left-5 top-2 text-xs text-purple-500 font-medium transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-purple-500"
              >
                Tell us a little about your situation*
              </label>
            </div>
                <TurnstileCaptcha  onVerify={(token) => setTurnstileToken(token)}
/>
            {/* Submit */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className="group bg-[#833cfe] hover:bg-[#6f2fe0] text-white flex items-center gap-2 px-7 py-3.5 rounded-2xl font-medium text-sm transition-all duration-200 shadow-lg shadow-purple-200 hover:shadow-purple-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Let's Connect"}

                <HugeiconsIcon
                  size={18}
                  icon={Navigation03Icon}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactForm;
