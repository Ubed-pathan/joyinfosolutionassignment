import React from 'react'

export default function Header() {
  return (
    <header className="w-full py-4 md:py-6">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex items-center gap-6">
        {/* Logo */}
        <a href="#" className="shrink-0 inline-flex items-center">
          <img src="/logo.svg" alt="MyEwaCare" className="h-16 md:h-[72px] w-auto" />
        </a>

        {/* Nav + CTA wrapper */}
        <div className="hidden md:flex flex-1 items-center relative">
          {/* White rounded nav pill */}
          <nav className="flex-1 h-16 lg:h-20 bg-white rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.06)] px-10 lg:px-16 flex items-center justify-center gap-10 lg:gap-16 text-[20px] lg:text-[24px] font-semibold text-black">
            <a href="#" className="hover:text-teal-700 transition-colors">Home</a>
            <a href="#services" className="hover:text-teal-700 transition-colors">Our Services</a>
            <a href="#blog" className="hover:text-teal-700 transition-colors">Our Blog</a>
            <a href="#events" className="hover:text-teal-700 transition-colors">Events</a>
            <a href="#about" className="hover:text-teal-700 transition-colors">About Us</a>
          </nav>

          {/* Teal CTA pill sits to the right, visually aligned with the nav pill */}
          <a
            href="#book"
            className="absolute right-[-6px] lg:right-[-10px] h-16 lg:h-20 inline-flex items-center bg-teal-600 hover:bg-teal-700 text-white text-[18px] lg:text-[22px] font-semibold px-6 lg:px-8 rounded-full whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
          >
            Schedule a Demo
          </a>
        </div>

        {/* Mobile CTA only */}
        <div className="md:hidden ml-auto">
          <a href="#book" className="inline-flex items-center bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-sm">
            Schedule a Demo
          </a>
        </div>
      </div>
    </header>
  )
}
