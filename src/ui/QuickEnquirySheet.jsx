'use client'

import TurnstileCaptcha from "@/components/common/TurnstileCaptcha"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

export default function QuickEnquirySheet({ isOpen, setIsOpen }) {
  const [mounted, setMounted] = useState(false)

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState("");

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }

    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  async function handleSubmit(e) {
    e.preventDefault()

    if (!fullName || !email || !phone) {
      alert("Please fill in your name, email, and phone number.")
      return
    }

    try {
      setLoading(true)

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "home-hero",
          fullName,
          email,
          phone,
          subject,
          message,
          turnstileToken,
        }),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        alert("Thank you! Your enquiry has been received.")

        setFullName("")
        setEmail("")
        setPhone("")
        setSubject("")
        setMessage("")

        setIsOpen(false)
      } else {
        alert("Something went wrong. Please try again.")
      }
    } catch (error) {
      console.error(error)
      alert("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) return null

  return createPortal(
    <>
      {/* BACKDROP */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{ zIndex: 999998 }}
      />

      {/* SHEET */}
      <div
        className={`fixed bottom-0 left-0 w-full bg-white rounded-t-3xl shadow-xl transform transition-all duration-500 ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ zIndex: 999999 }}
      >
        <div className="flex justify-center py-2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        <div className="p-5 max-h-[85vh] overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4 text-center">
            Quick Enquiry
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-xl"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-xl"
            />

            <input
              type="tel"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-xl"
            />

            <textarea
              placeholder="Message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-xl"
            />
            <TurnstileCaptcha
              onVerify={(token) => setTurnstileToken(token)}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full text-lg bg-linear-to-b from-purple-500 to-purple-800 text-white py-3 rounded-full disabled:opacity-60"
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </>,
    document.body
  )
}