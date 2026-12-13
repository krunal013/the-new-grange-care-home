'use client'

import EnquiryForm from "@/components/common/EnquiryForm"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

export default function QuickEnquirySheet({ isOpen, setIsOpen }) {
  const [mounted, setMounted] = useState(false)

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

          <EnquiryForm
            formType="home-hero"
            inputClass="w-full bg-white border border-gray-300 p-3 rounded-xl"
            buttonClass="w-full text-lg bg-linear-to-b from-purple-500 to-purple-800 text-white py-3 rounded-full disabled:opacity-60"
            buttonLabel="Submit"
            onSuccess={() => setIsOpen(false)}
          />
        </div>
      </div>
    </>,
    document.body
  )
}