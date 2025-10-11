import React from 'react'

export default function Hero() {
  return (
    <section className="mt-12 bg-gradient-to-r from-teal-50 to-white rounded-2xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-8">
      <div className="md:w-1/2">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight">Expert Multispeciality <span className="text-teal-600">Surgery Consultations</span></h1>
        <p className="mt-6 text-lg text-gray-600">At MyEwacare, we offer expert multispeciality surgery consultations with patient-centric care across India. Our surgeons provide guidance in orthopedics, cardiac, bariatric, cosmetic, and more.</p>
        <div className="mt-8">
          <button className="bg-teal-700 text-white px-6 py-3 rounded-full">Book Consultation</button>
        </div>
      </div>

      <div className="md:w-1/2 flex justify-center">
        <div className="w-80 h-80 rounded-full bg-teal-600 flex items-center justify-center">
          <svg width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="110" cy="110" r="110" fill="#e6fbfa"/>
          </svg>
        </div>
      </div>
    </section>
  )
}
