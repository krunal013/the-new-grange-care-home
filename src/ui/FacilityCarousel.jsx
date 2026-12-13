'use client'
import Image from 'next/image'
import { useRef, useEffect, useCallback } from 'react'

export default function FacilityCarousel({ title, desc, data }) {
  const scrollRef = useRef(null)
  const isDragging = useRef(false)
  const startX = useRef(0)
  const scrollLeftStart = useRef(0)
  const dragDelta = useRef(0)
  const currentIndex = useRef(0)
  const isSnapping = useRef(false)
  const rafId = useRef(null)
  // Whether the current interaction is touch-based (so we skip JS snap on desktop)
  const isTouch = useRef(false)

  const getCardWidth = useCallback(() => {
    const card = scrollRef.current?.querySelector('[data-card]')
    if (!card) return 0
    return card.offsetWidth + 20 // 20 = gap
  }, [])

  // Temporarily disable CSS scroll-snap so the JS animation can drive scrollLeft freely,
  // then re-enable it after animation completes.
  const snapToIndex = useCallback(
    (index) => {
      const track = scrollRef.current
      if (!track) return

      // Cancel any in-progress animation
      if (rafId.current) cancelAnimationFrame(rafId.current)

      const cardWidth = getCardWidth()
      const maxIndex = data.length - 1
      const clamped = Math.max(0, Math.min(index, maxIndex))
      currentIndex.current = clamped
      isSnapping.current = true

      // Disable CSS snap so the browser doesn't fight our JS animation
      track.style.scrollSnapType = 'none'

      const targetScroll = clamped * cardWidth
      const start = track.scrollLeft
      const distance = targetScroll - start
      const duration = 500
      let startTime = null

      const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4)

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp
        const elapsed = timestamp - startTime
        const progress = Math.min(elapsed / duration, 1)
        track.scrollLeft = start + distance * easeOutQuart(progress)
        if (progress < 1) {
          rafId.current = requestAnimationFrame(animate)
        } else {
          track.scrollLeft = targetScroll
          // Re-enable CSS snap after animation so touch still snaps naturally
          track.style.scrollSnapType = 'x mandatory'
          isSnapping.current = false
          rafId.current = null
        }
      }
      rafId.current = requestAnimationFrame(animate)
    },
    [data.length, getCardWidth]
  )

  // ─── Mouse drag (desktop) ────────────────────────────────────────────────
  const onMouseDown = useCallback((e) => {
    if (isSnapping.current) return
    isTouch.current = false
    isDragging.current = true
    dragDelta.current = 0
    startX.current = e.pageX
    scrollLeftStart.current = scrollRef.current.scrollLeft
    // Disable snap while dragging so scrollLeft moves freely
    scrollRef.current.style.scrollSnapType = 'none'
    scrollRef.current.style.cursor = 'grabbing'
    e.preventDefault()
  }, [])

  const onMouseUp = useCallback(() => {
    if (!isDragging.current) return
    isDragging.current = false
    scrollRef.current.style.cursor = 'grab'
    const threshold = getCardWidth() * 0.2
    if (dragDelta.current < -threshold) snapToIndex(currentIndex.current + 1)
    else if (dragDelta.current > threshold) snapToIndex(currentIndex.current - 1)
    else snapToIndex(currentIndex.current)
  }, [getCardWidth, snapToIndex])

  const onMouseLeave = useCallback(() => {
    if (!isDragging.current) return
    isDragging.current = false
    scrollRef.current.style.cursor = 'grab'
    snapToIndex(currentIndex.current)
  }, [snapToIndex])

  const onMouseMove = useCallback((e) => {
    if (!isDragging.current || isSnapping.current) return
    e.preventDefault()
    dragDelta.current = e.pageX - startX.current
    scrollRef.current.scrollLeft = scrollLeftStart.current - dragDelta.current
  }, [])

  // ─── Touch: let browser handle natively, sync index on end ──────────────
  const onTouchStart = useCallback((e) => {
    isTouch.current = true
    startX.current = e.touches[0].clientX
  }, [])

  const onTouchEnd = useCallback(() => {
    // Wait a tick for CSS snap to settle, then read the final position
    setTimeout(() => {
      const cardWidth = getCardWidth()
      if (!cardWidth || !scrollRef.current) return
      const newIndex = Math.round(scrollRef.current.scrollLeft / cardWidth)
      currentIndex.current = Math.max(0, Math.min(newIndex, data.length - 1))
    }, 100)
  }, [getCardWidth, data.length])

  // Sync index on any scroll (covers momentum / programmatic)
  const onScroll = useCallback(() => {
    if (isDragging.current || isSnapping.current) return
    const cardWidth = getCardWidth()
    if (!cardWidth) return
    const newIndex = Math.round(scrollRef.current.scrollLeft / cardWidth)
    currentIndex.current = Math.max(0, Math.min(newIndex, data.length - 1))
  }, [getCardWidth, data.length])

  // Fade edges
  useEffect(() => {
    const cards = scrollRef.current?.querySelectorAll('[data-card]')
    if (!cards) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const r = entry.intersectionRatio
          entry.target.style.opacity = r < 0.5 ? String(0.3 + r * 0.7) : '1'
          entry.target.style.transition = 'opacity 0.3s ease'
        })
      },
      {
        root: scrollRef.current,
        threshold: Array.from({ length: 21 }, (_, i) => i * 0.05),
      }
    )
    cards.forEach((c) => observer.observe(c))
    return () => observer.disconnect()
  }, [data])

  return (
    <section className="bg-linear-to-r from-white to-purple-100 py-8 lg:py-16">
      <div className="mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between px-6 md:px-20 mb-10 gap-4">
          <h2
            className="text-[32px] md:text-[42px] font-semibold leading-[1.2] text-[#1e1040] max-w-sm"
          >
            {title}
          </h2>

          {/* Arrow buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => snapToIndex(currentIndex.current - 1)}
              aria-label="Previous"
              className="w-11 h-11 cursor-pointer rounded-full flex items-center justify-center border-2 transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                borderColor: '#6d28d9',
                color: '#6d28d9',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#6d28d9'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = '#6d28d9'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              onClick={() => snapToIndex(currentIndex.current + 1)}
              aria-label="Next"
              className="w-11 h-11 cursor-pointer rounded-full flex items-center justify-center border-2 transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                borderColor: '#6d28d9',
                color: '#6d28d9',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#6d28d9'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = '#6d28d9'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* CAROUSEL */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-6 ml-6 md:ml-20"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            cursor: 'grab',
            userSelect: 'none',
            // Native smooth scroll snap — hardware-accelerated on mobile
            WebkitOverflowScrolling: 'touch',
            overflowX: 'scroll',
            scrollSnapType: 'x mandatory',
            // Prevents the bounce/freeze on iOS during fast swipes
            overscrollBehaviorX: 'contain',
          }}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onScroll={onScroll}
        >
          {data.map((item, i) => (
            <div
              key={i}
              data-card
              className="flex-shrink-0 w-[300px] md:w-[500px]"
              style={{
                opacity: 1,
                // Each card snaps at its leading edge
                scrollSnapAlign: 'start',
                // Prevent snap overshoot jank on older iOS
                scrollSnapStop: 'normal',
              }}
            >
              <div className="relative h-[240px] md:h-[320px] rounded-2xl overflow-hidden mb-3 pointer-events-none">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  draggable={false}
                  sizes="(max-width: 767px) 300px, 500px"
                  className="object-cover"
                  style={{ objectPosition: item.position }}
                />
                <div
                  className="absolute bottom-4 left-4 bg-white/95 rounded-xl p-3 text-[13px] leading-[1.6]"
                  style={{
                    color: '#1e1040',
                    fontFamily: 'Georgia, serif',
                    fontStyle: 'italic',
                    maxWidth: 'calc(100% - 2rem)',
                  }}
                >
                  &ldquo;{item.quote}&rdquo;
                </div>
              </div>

              <div className="px-1">
                <h3
                  className="text-[22px] leading-tight"
                  style={{
                    fontWeight: 400,
                    color: '#1e1040',
                  }}
                >
                  {item.title}
                </h3>
                <p className="text-[13px] mt-0.5" style={{ color: '#6b5a8e' }}>
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
          <div className="flex-shrink-0 w-6 md:w-10" />
        </div>
      </div>

      <style>{`div::-webkit-scrollbar { display: none; }`}</style>
    </section>
  )
}