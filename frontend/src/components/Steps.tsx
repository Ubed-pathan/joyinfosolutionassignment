import React from 'react'

const steps = [
  'Visit myewacare.com',
  'Select your specialty',
  'Pick date & time',
  'Upload medical records',
  'Receive your personalized care plan'
]

export default function Steps() {
  return (
    <div className="p-6">
      <h3 className="text-3xl font-bold text-gray-800 text-center mb-8">How to Book a Surgery Consultation</h3>
      <div className="flex items-center justify-between gap-6">
        {steps.map((s, i) => (
          <div key={s} className="flex-1 text-center">
            <div className="mx-auto w-20 h-20 border-2 border-teal-300 rounded flex items-center justify-center text-2xl font-bold text-teal-700">{i + 1}</div>
            <p className="mt-4 text-gray-600">{s}</p>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <button className="bg-teal-700 text-white px-8 py-3 rounded-full">Book Your Consultation Online Now</button>
      </div>
    </div>
  )
}
