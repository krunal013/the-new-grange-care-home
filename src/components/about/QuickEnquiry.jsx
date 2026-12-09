"use client";
import { CallRinging04FreeIcons, CallRinging04Icon, MailLove01Icon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";
import React, { useState } from "react";
import TurnstileCaptcha from "../common/TurnstileCaptcha";

function QuickEnquiryPremium() {
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

const [formData, setFormData] = useState({
  fullName: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
  consent: false,
});

const handleChange = (e) => {
  const { name, value, type, checked } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value,
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.consent) {
    alert("Please accept the privacy policy.");
    return;
  }

  try {
    setLoading(true);

    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        formType: "about-page",
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        turnstileToken,
      }),
    });

   const result = await response.json();

if (!response.ok) {
  alert(result.message);
  return;
}

    if (result.success) {
      alert("Thank you! Your enquiry has been received.");

      setFormData({
        fullName: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
        consent: false,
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
    <section className="w-full py-10 lg:py-20 px-6 md:px-12 lg:px-20 bg-[#f9f7fb]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-stretch">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-between">
          
          <div>
            <p className="text-sm text-purple-600 font-medium uppercase tracking-wide">
              Quick Enquiry
            </p>

            <h2 className="mt-3 text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">
              Speak with <br/> our team today
            </h2>

            <p className="mt-5 text-gray-600 text-sm md:text-base max-w-md">
              Thinking about care for someone you love can feel overwhelming. Emma, Jeron
              and Tracey are here to listen, answer your questions and talk you through availability.
            </p>

            {/* person info (like reference design) */}
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-200 flex items-center justify-center text-sm font-medium">
                NG
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  The New Grange Team
                </p>
                <p className="text-xs text-gray-500">
                  Here to help, every step of the way
                </p>
              </div>
            </div>
          </div>

          {/* CALL + EMAIL BUTTONS */}
          <div className="mt-10 flex flex-row gap-4 ">
            <a
              href="tel:+441903213693"
              className="flex gap-3  items-center px-6 py-3 md:px-7 md:py-4 rounded-full bg-white border border-gray-200  md:text-xl font-medium hover:bg-gray-100 transition"
            >
             <HugeiconsIcon icon={CallRinging04FreeIcons} /> Call Us
            </a>

            <a
              href="mailto:admin@thenewgrange-dementiacarehome.co.uk"
              className="flex gap-3  items-center px-6 py-3 md:px-7 md:py-4 rounded-full bg-white border border-gray-200  md:text-xl font-medium hover:bg-gray-100 transition"
            >
             <HugeiconsIcon icon={MailLove01Icon} /> Email Us
            </a>
          </div>

        </div>

        {/* RIGHT FORM */}
        <div className="bg-linear-to-br from-[#f5e3ffcc] to-[#e7e2fecc] backdrop-blur-xl border border-white/40 p-6 md:p-8 rounded-3xl">
  
  <form onSubmit={handleSubmit} className="space-y-5">

    {/* INPUT */}
    
    <input
  type="text"
  name="fullName"
  value={formData.fullName}
  onChange={handleChange}
  required
  placeholder="Full Name"
  className="w-full px-5 py-4 rounded-full bg-white/60 backdrop-blur-md border border-white/40 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
/>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        
    <input
  type="tel"
  name="phone"
  value={formData.phone}
  onChange={handleChange}
  required
  placeholder="Phone Number"
  className="w-full px-5 py-4 rounded-full bg-white/60 backdrop-blur-md border border-white/40 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
/>

   <input
  type="email"
  name="email"
  value={formData.email}
  onChange={handleChange}
  required
  placeholder="Email Address"
  className="w-full px-5 py-4 rounded-full bg-white/60 backdrop-blur-md border border-white/40 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
/>
    </div>


   <input
  type="text"
  name="subject"
  value={formData.subject}
  onChange={handleChange}
  required
  placeholder="Subject"
  className="w-full px-5 py-4 rounded-full bg-white/60 backdrop-blur-md border border-white/40 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
/>

    {/* TEXTAREA */}
    <textarea
  rows="4"
  name="message"
  value={formData.message}
  onChange={handleChange}
  required
  placeholder="Your Message"
  className="w-full px-5 py-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/40 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none transition"
/>

    {/* CONSENT */}
    <div className="flex items-start gap-3 text-xs text-gray-500">
      <input
  type="checkbox"
  name="consent"
  checked={formData.consent}
  onChange={handleChange}
  className="mt-1 accent-purple-500"
/>
      <p>
        I agree that my personal data will be processed in accordance
        with the privacy policy.
      </p>
    </div>
    <TurnstileCaptcha
  onVerify={(token) => setTurnstileToken(token)}
/>

    {/* BUTTON */}
    <button
  type="submit"
  disabled={loading}
  className="w-full py-4 rounded-full text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 transition-all duration-300 shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
>
  {loading ? "Sending..." : "Send Message"}
</button>

  </form>
</div>

      </div>
    </section>
  );
}

export default QuickEnquiryPremium;
