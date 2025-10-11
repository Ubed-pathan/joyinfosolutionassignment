import React from 'react'

export default function Header() {
  return (
    <header className="w-full py-4 md:py-6">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center gap-4 md:gap-8">
        {/* Logo */}
        <a href="#" className="shrink-0 inline-flex items-center">
          <img src="/logo.svg" alt="MyEwaCare" className="h-14 md:h-16 w-auto" />
        </a>

        {/* Nav pill */}
        <div className="flex-1 hidden md:flex items-center">
          <nav className="flex-1 bg-white rounded-full shadow-sm px-10 py-4 flex items-center justify-center gap-12 text-xl text-black/90 font-medium">
            <a href="#" className="hover:text-teal-700 transition-colors">Home</a>
            <a href="#services" className="hover:text-teal-700 transition-colors">Our Services</a>
            <a href="#blog" className="hover:text-teal-700 transition-colors">Our Blog</a>
            <a href="#events" className="hover:text-teal-700 transition-colors">Events</a>
            <a href="#about" className="hover:text-teal-700 transition-colors">About Us</a>
          </nav>

          {/* CTA */}
          <a href="#book" className="ml-4 inline-flex items-center bg-teal-600 hover:bg-teal-700 text-white text-lg font-semibold px-6 py-3 rounded-full whitespace-nowrap shadow-sm">
            Schedule a Demo
          </a>
        </div>

        {/* Simple mobile CTA only */}
        <div className="md:hidden ml-auto">
          <a href="#book" className="inline-flex items-center bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-sm">
            Schedule a Demo
          </a>
        </div>
      </div>
    </header>
  )
}
