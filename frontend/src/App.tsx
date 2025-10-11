import React from 'react'
import Hero from './components/Hero'
import ServicesGrid from './components/ServicesGrid'
import SupportCards from './components/SupportCards'
import Steps from './components/Steps'
import ContactForm from './components/ContactForm'
import Header from './components/Header'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />

      <main className="px-8">
        <Hero />
        <section className="mt-20">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-800">Surgical Specialities</h2>
          <ServicesGrid />
        </section>

        <section className="mt-24">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-teal-700">Patient Support & Care Coordination</h2>
          <SupportCards />
        </section>

        <section className="mt-24">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Steps />
            <div className="bg-teal-600 rounded-2xl p-8 text-white">
              <h3 className="text-3xl font-bold mb-4">Conclusion</h3>
              <p className="text-lg">Experience expert <strong>multispeciality surgery services</strong> with Myewacare — combining advanced surgical expertise, patient-focused care, and seamless support</p>
            </div>
          </div>
        </section>

        <section className="mt-24">
          <ContactForm />
        </section>
      </main>

      <footer className="mt-20 bg-teal-100 py-12 px-8">
        <div className="max-w-6xl mx-auto flex justify-between items-start">
          <div>
            <div className="w-32 h-12 bg-teal-300 rounded mb-6">logo</div>
            <div className="flex gap-4 mb-4">
              <a className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">in</a>
              <a className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">ig</a>
              <a className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">yt</a>
              <a className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">tw</a>
            </div>
          </div>
          <div className="text-right">
            <p>Imagine HealthFin Private Limited | CIN :U74110MH2020PTC339796</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
