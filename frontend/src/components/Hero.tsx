import React from 'react'

export default function Hero() {
  return (
    <section
      className="mt-8 md:mt-12 rounded-2xl p-8 md:p-14 lg:p-16 flex flex-col md:flex-row items-center gap-10 lg:gap-16"
      style={{
        background: 'linear-gradient(135deg, #F4FEFE 0%, #EAFDFB 35%, #DFFBFA 60%, #CCF7F6 100%)'
      }}
    >
      <div className="md:w-1/2">
        <h1 className="text-[40px] leading-[1.1] md:text-[64px] md:leading-[1.05] font-extrabold text-gray-900">
          Expert Multispeciality
          <br />
          <span className="text-teal-600">Surgery Consultations</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-xl">
          At MyEwacare, we offer expert multispeciality surgery consultations with patient-centric care across India. Our surgeons provide guidance in orthopedics, cardiac, bariatric, cosmetic, and more.
        </p>
        <div className="mt-8">
          <a href="#book" className="inline-flex items-center bg-teal-700 hover:bg-teal-800 text-white text-lg font-semibold px-7 py-4 rounded-full shadow">
            Book Consultation
          </a>
        </div>
      </div>

      <div className="md:w-1/2 flex justify-center">
        <img src="/hero-illustration.svg" alt="Doctor consultation" className="w-[420px] h-[420px] max-w-full" />
      </div>
    </section>
  )
}
