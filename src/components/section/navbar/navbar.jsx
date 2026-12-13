// "use client";
// import { useState, useEffect } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import Logo from "@/../public/assets/images/Brand/butterfly.png";

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showFloatingNav, setShowFloatingNav] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const triggerPoint = window.innerHeight * 0.3; // 80vh
//       setShowFloatingNav(window.scrollY > triggerPoint);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       {/* ================= NORMAL HEADER ================= */}
//       <header className="w-full bg-[#fafaf7] text-black relative z-40">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="flex items-center justify-between py-5">
//             {/* Logo */}
//             <Link
//               href="/"
//               className="text-xl font-semibold tracking-wide flex items-center gap-2"
//             >
//               Hatley Court Haven
//               <Image src={Logo} alt="Logo" className="w-10 h-8 mb-1" />
//             </Link>

//             {/* Desktop Nav */}
//             <nav
//               className="hidden lg:flex items-center gap-1 text-sm font-medium
//               bg-white/60 backdrop-blur-md border border-black/[0.08]
//               rounded-full px-2 py-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
//             >
//               {[
//                 "Our Care",
//                 "Facilities",
//                 "Activities",
//                 "The Gallery",
//                 "Recruitment",
//               ].map((item) => (
//                 <Link
//                   key={item}
//                   href="#"
//                   className="px-4 py-1.5 rounded-full hover:bg-black/[0.05] transition text-gray-700"
//                 >
//                   {item}
//                 </Link>
//               ))}
//             </nav>

//             {/* CTA */}
//             <div className="hidden lg:block">
//               <Link
//                 href="#"
//                 className="bg-[#7132CA] text-white px-5 py-2.5 rounded-full text-sm font-semibold
//                 hover:bg-[#6128b5] active:scale-[0.98] transition-all
//                 shadow-[0_2px_8px_rgba(113,50,202,0.35)]"
//               >
//                 Start A Care Enquiry
//               </Link>
//             </div>

//             {/* Mobile Toggle */}
//             <button
//               onClick={() => setMenuOpen(!menuOpen)}
//               className="lg:hidden text-2xl"
//             >
//               {menuOpen ? "✕" : "☰"}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {menuOpen && (
//           <div className="lg:hidden bg-[#7132CA] px-6 pb-6 space-y-4 text-sm font-medium">
//             <Link href="/our-care" className="block text-white">
//               about
//             </Link>
//             <Link href="/our-care" className="block text-white">
//               Our Care
//             </Link>
//             <Link href="/facilities" className="block text-white">
//               Facilities
//             </Link>
//             <Link href="#" className="block text-white">
//               Activities
//             </Link>
//             <Link href="#" className="block text-white">
//               The Gallery
//             </Link>
//             <Link href="#" className="block text-white">
//               Recruitment
//             </Link>
//             <Link
//               href="#"
//               className="block bg-white text-[#7132CA] px-5 py-2.5 rounded-full text-center font-semibold mt-4"
//             >
//               Start A Care Enquiry
//             </Link>
//           </div>
//         )}
//       </header>

//       {/* ================= FLOATING PILL NAV ================= */}
//       <div
//         className={`hidden lg:flex max-w-7xl fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out
//         ${
//           showFloatingNav
//             ? "opacity-100 translate-y-0 scale-100"
//             : "opacity-0 -translate-y-6 scale-95 pointer-events-none"
//         }`}
//       >
//         <div
//           className="flex items-center justify-between gap-4 px-3 py-3 shadow-xl
//   w-320 max-w-[95vw]
//   bg-white
//   border border-black/8
//   rounded-full"
//         >
//           {/* Logo small */}
//           <Link
//             href="/"
//             className="text-xl font-semibold tracking-wide flex items-center gap-2 px-3"
//           >
//             Hatley Court Haven
//             <Image src={Logo} alt="Logo" className="w-10 h-8 mb-1" />
//           </Link>
//           {/* Nav */}
//           <nav className="flex items-center gap-1 text-sm font-medium">
//             {[
//               "Our Care ",
//               "Facilities",
//               "Activities",
//               "Gallary",
//               "Recruitment",
//             ].map((item) => (
//               <Link
//                 key={item}
//                 href="#"
//                 className="px-3 py-1.5 rounded-full hover:bg-black/[0.05] transition text-gray-700"
//               >
//                 {item}
//               </Link>
//             ))}
//           </nav>

//           {/* CTA */}
//           <Link
//             href="#"
//             className="ml-2 bg-linear-to-b from-[#883cf1] to-[#6128b5] border border-white text-white px-4 py-2.5 rounded-full text-sm font-semibold
//             hover:bg-[#6128b5] transition"
//           >
//             Start A Care Enquiry
//           </Link>
//         </div>
//       </div>
//     </>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Menu, X, MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";
import Logo from "@/../public/assets/images/Brand/butterfly.png";
import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";
import { BOOK_VISIT_URL, CHECK_AVAILABILITY_URL, PHONE_DISPLAY, PHONE_HREF, REFERRAL_URL } from "@/lib/site";

const NAV_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "Our Care", href: "/our-care" },
  { label: "Facilities", href: "/facilities" },
  { label: "The Gallery", href: "/gallery" },
  { label: "Our Care Homes", href: "/our-care-homes" },
];

export default function ExpandableHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const navRef = useRef(null);
  const pillRef = useRef(null);

  const isHomePage = pathname === "/";

  const [isXl, setIsXl] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1280 : false
  );

  useEffect(() => {
    if (!navRef.current || !pillRef.current) return;
    const activeLink = navRef.current.querySelector(`a[href="${pathname}"]`);
    if (activeLink) {
      const { offsetLeft, offsetWidth } = activeLink;
      pillRef.current.style.width = `${offsetWidth}px`;
      pillRef.current.style.transform = `translateX(${offsetLeft}px)`;
    }
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const mq = window.matchMedia("(min-width: 1280px)");
    const update = () => {
      setIsXl(mq.matches);
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", update);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      mq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open && !isXl ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, isXl]);

  useEffect(() => {
    const handler = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  if (!mounted)
    return (
      <div
        className="max-w-full"
        style={{
          position: "fixed",
          top: 14,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 999,
          height: 54,
          borderRadius: 25,
          background: "rgba(255,255,255,0.97)",
          border: "1.5px solid rgba(124,58,237,0.35)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
        }}
      />
    );

  // ─────────────────────────────────────────────────────────────────────────
  // XL+: Top info bar + sticky frosted header on scroll
  // ─────────────────────────────────────────────────────────────────────────
  if (isXl) {
    return (
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 999,
          transition:
            "background 0.4s ease, box-shadow 0.4s ease, backdrop-filter 0.4s ease",
          background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(139,92,246,0.12)"
            : "1px solid transparent",
        }}
      >
        {/* ── TOP INFO BAR — hidden on home page, hidden when scrolled on other pages ── */}
        {!isHomePage && (
          <div
            style={{
              background:
                "linear-gradient(90deg, #4c1d95 0%, #7c3aed 50%, #9333ea 100%)",
              overflow: "hidden",
              maxHeight: scrolled ? 0 : 42,
              opacity: scrolled ? 0 : 1,
              transition:
                "max-height 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease",
            }}
          >
            <div
              style={{
                maxWidth: 1280,
                margin: "0 auto",
                padding: "0 40px",
                height: 42,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {/* LEFT: Address */}
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <MapPin size={15} color="rgba(255,255,255,0.85)" strokeWidth={2} />
                <a
                  href="https://maps.google.com/?q=The+New+Grange+10-16+Homefield+Road+Worthing+BN11+2HZ"
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.92)",
                    letterSpacing: "0.01em",
                    textDecoration: "none",
                  }}
                >
                  10–16 Homefield Road, Worthing, BN11 2HZ
                </a>
              </div>

              {/* RIGHT: Phone + Email */}
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                {/* Phone */}
                <a
                  href="tel:+441903213693"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    textDecoration: "none",
                    color: "#fff",
                  }}
                >
                  <Phone size={15} color="rgba(255,255,255,0.85)" strokeWidth={2} />
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: "#fff",
                      letterSpacing: "0.02em",
                    }}
                  >
                    +44 1903 213 693
                  </span>
                </a>

                {/* Divider */}
                <span
                  style={{
                    width: 1,
                    height: 18,
                    background: "rgba(255,255,255,0.3)",
                  }}
                />

                {/* Email */}
                <a
                  href="mailto:admin@thenewgrange-dementiacarehome.co.uk"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    textDecoration: "none",
                    color: "rgba(255,255,255,0.88)",
                  }}
                >
                  <Mail size={15} color="rgba(255,255,255,0.85)" strokeWidth={2} />
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.92)",
                      letterSpacing: "0.01em",
                    }}
                  >
                    admin@thenewgrange-dementiacarehome.co.uk
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Top accent bar */}
        <div
          style={{
            height: 3,
            background:
              "linear-gradient(90deg, #7c3aed 0%, #a855f7 50%, #c084fc 100%)",
            opacity: scrolled ? 1 : 0.55,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* ── MAIN NAV ROW ── */}
        <div
          style={{
            maxWidth: 1380,
            margin: "0 auto",
            padding: "0 40px",
            height: scrolled ? 80 : 96,
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            alignItems: "center",
            gap: 32,
            transition: "height 0.45s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {/* ── LEFT: Logo ── */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <Image
              src={Logo}
              alt="The New Grange Dementia Care Home logo"
              style={{
                objectFit: "contain",
                width: "auto",
                height: scrolled ? 52 : 52,
                transition: "height 0.45s cubic-bezier(0.16,1,0.3,1)",
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <span
                style={{
                  fontSize: scrolled ? 22 : 23,
                  fontWeight: 800,
                  color: "#1a0533",
                  letterSpacing: "-0.025em",
                  lineHeight: 1.1,
                  transition: "font-size 0.45s cubic-bezier(0.16,1,0.3,1)",
                  whiteSpace: "nowrap",
                }}
              >
                The New Grange
              </span>
              <span
                style={{
                  fontSize: scrolled ? 11 : 12.5,
                  fontWeight: 700,
                  color: "#7c3aed",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  transition: "font-size 0.45s cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                Dementia Care Home
              </span>
            </div>
          </Link>

          {/* ── CENTER: Nav links ── */}
          <nav
            className="w-fit mx-auto"
            ref={navRef}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              position: "relative",
              background: "rgba(255,255,255,0.7)",
              border: scrolled ? "1px" : "0px",
              borderRadius: 9999,
              padding: "6px 12px",
              backdropFilter: "blur(8px)",
            }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                style={{
                  fontSize: 14.5,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  color:
                    pathname === link.href
                      ? "#6d28d9"
                      : scrolled
                      ? "#374151"
                      : "#232323",
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                  padding: "8px 16px",
                  borderRadius: 9999,
                  background:
                    pathname === link.href
                      ? "rgba(124,58,237,0.09)"
                      : "transparent",
                  transition: "color 0.2s ease, background 0.2s ease",
                  zIndex: 1,
                }}
                onMouseEnter={(e) => {
                  if (pathname !== link.href) {
                    e.currentTarget.style.color = "#7c3aed";
                    e.currentTarget.style.background = "rgba(124,58,237,0.06)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (pathname !== link.href) {
                    e.currentTarget.style.color = scrolled ? "#374151" : "#232323";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ── RIGHT: CTA ── */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              flexShrink: 0,
            }}
          >
            <Link
              href={BOOK_VISIT_URL}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 26px",
                borderRadius: 9999,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.01em",
                whiteSpace: "nowrap",
                textDecoration: "none",
                cursor: "pointer",
                color: "#fff",
                background: "linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)",
                boxShadow: "0 2px 14px rgba(124,58,237,0.38)",
                border: "1.5px solid rgba(167,139,250,0.3)",
                transition:
                  "transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 22px rgba(124,58,237,0.48)";
                e.currentTarget.style.background =
                  "linear-gradient(135deg, #6d28d9 0%, #7c3aed 100%)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 2px 14px rgba(124,58,237,0.38)";
                e.currentTarget.style.background =
                  "linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)";
              }}
            >
              Book a Visit <HugeiconsIcon size={18} icon={ArrowRight02Icon} />
            </Link>
          </div>
        </div>
      </header>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SM / MD / LG: Mobile Expandable Pill
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 998,
          background: "rgba(30,0,60,0.45)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
        aria-hidden="true"
      />

      {/* Pill / Expanded Panel */}
      <div
        className="border border-purple-100"
        style={{
          position: "fixed",
          top: 14,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 999,
          width: open ? "min(95vw, 480px)" : "min(95vw, 92%)",
          maxHeight: open ? "min(88vh, 680px)" : 60,
          borderRadius: 35,
          background: open ? "#fff" : "rgba(255,255,255,0.97)",
          backdropFilter: open ? "none" : "blur(18px)",
          WebkitBackdropFilter: open ? "none" : "blur(18px)",
          overflow: "hidden",
          transition:
            "width 1.2s cubic-bezier(0.16,1,0.3,1), max-height 0.9s cubic-bezier(0.16,1,0.3,1), border-radius 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease, background 0.3s ease",
        }}
      >
        {/* Pill Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 18px",
            height: 54,
            flexShrink: 0,
            borderBottom: open ? "1px solid rgba(139,92,246,0.1)" : "none",
            overflow: "visible",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
              opacity: 1,
            }}
          >
            <Image
              src={Logo}
              alt="The New Grange logo"
              width={32}
              height={32}
              style={{ objectFit: "contain", width: 32, height: 32 }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#1a0533",
                  letterSpacing: "-0.025em",
                  lineHeight: 1.1,
                  opacity: 1,
                  visibility: "visible",
                }}
              >
                The New Grange
              </span>
              <span
                style={{
                  fontSize: 7,
                  fontWeight: 700,
                  color: "#7c3aed",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  opacity: 1,
                  visibility: "visible",
                }}
              >
                Dementia Care Home
              </span>
            </div>
          </Link>

          {/* Toggle Button */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            style={{
              background: open ? "rgba(124,58,237,0.08)" : "none",
              border: "none",
              cursor: "pointer",
              padding: 7,
              borderRadius: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#7c3aed",
              flexShrink: 0,
            }}
          >
            {open ? (
              <X size={22} color="#7c3aed" />
            ) : (
              <Menu size={22} color="#7c3aed" />
            )}
          </button>
        </div>

        {/* Expanded Content */}
        <div
          style={{
            opacity: open ? 1 : 0,
            transform: open ? "translateY(0)" : "translateY(10px)",
            transition: open
              ? "opacity 0.4s ease 0.12s, transform 0.4s ease 0.12s"
              : "opacity 0.18s ease, transform 0.18s ease",
            padding: "24px 26px 28px",
            overflowY: "auto",
            maxHeight: "calc(min(88vh, 680px) - 55px)",
          }}
        >
          {/* Section label */}
          <p
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#a78bfa",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Navigate
          </p>

          {/* Nav links */}
          <nav style={{ marginBottom: 28 }}>
            {NAV_LINKS.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "13px 0",
                  borderBottom: "1px solid rgba(139,92,246,0.08)",
                  textDecoration: "none",
                  color: "#1a0533",
                  fontSize: "clamp(20px, 5vw, 26px)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#7c3aed")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#1a0533")}
              >
                {link.label}
                <span style={{ fontSize: 16, color: "#c4b5fd" }}>→</span>
              </Link>
            ))}
          </nav>

          {/* CTA block */}
          <Link
            href={BOOK_VISIT_URL}
            onClick={() => setOpen(false)}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
              borderRadius: 16,
              padding: "18px 20px",
              textDecoration: "none",
              background: "linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)",
              boxShadow: "0 4px 20px rgba(124,58,237,0.3)",
              transition: "transform 0.18s ease, box-shadow 0.18s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow = "0 8px 28px rgba(124,58,237,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(124,58,237,0.3)";
            }}
          >
            <p
              style={{ color: "#fff", fontWeight: 700, fontSize: 16, margin: 0 }}
            >
              Book a Visit
            </p>
            <p
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: 13,
                margin: 0,
              }}
            >
              Come and meet us and see the home for yourself
            </p>
          </Link>

          <div className="mt-3 grid grid-cols-2 gap-3 text-center text-sm font-semibold">
            <Link
              href={CHECK_AVAILABILITY_URL}
              onClick={() => setOpen(false)}
              className="rounded-2xl border border-purple-300 px-3 py-3 text-purple-700"
            >
              Check Availability
            </Link>
            <a
              href={PHONE_HREF}
              className="rounded-2xl border border-purple-300 px-3 py-3 text-purple-700"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <Link
            href={REFERRAL_URL}
            onClick={() => setOpen(false)}
            className="mt-4 block text-center text-sm font-medium text-gray-600 underline"
          >
            Healthcare professional? Make a Referral
          </Link>
        </div>
      </div>
    </>
  );
}