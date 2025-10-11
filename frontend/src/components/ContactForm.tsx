import React from 'react'

export default function ContactForm() {
  return (
    <div className="bg-gradient-to-r from-teal-600 to-teal-500 rounded-2xl p-12 text-white mt-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 items-center">
        <div className="md:col-span-2">
          <h2 className="text-4xl font-bold">Get Your Expert Multispeciality Surgery Consultations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <input className="p-4 rounded-lg bg-teal-700/30 placeholder-white" placeholder="Name" />
            <input className="p-4 rounded-lg bg-teal-700/30 placeholder-white" placeholder="Email/Phone" />
            <input className="p-4 rounded-lg bg-teal-700/30 placeholder-white" placeholder="Brief Medical Concern" />
          </div>
          <div className="mt-6">
            <label className="inline-flex items-center gap-4 bg-teal-700/30 p-3 rounded-lg">
              <span>Upload Medical Records</span>
              <input type="file" className="hidden" />
              <button className="ml-4 bg-white text-teal-700 px-4 py-2 rounded">Choose File</button>
            </label>
          </div>
          <div className="mt-8">
            <button className="bg-white text-teal-700 px-8 py-4 rounded-full font-semibold">Start Consultation</button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-64 h-80 bg-white rounded-xl text-teal-700 flex items-center justify-center">Dr image</div>
        </div>
      </div>
    </div>
  )
}
