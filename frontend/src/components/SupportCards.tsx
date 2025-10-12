import React from 'react'

const cards = [
  'Insurance Assistance',
  'Financing & EMI Options',
  'Scheduling & Care Coordination',
  'Virtual Consultation',
  'Post-Surgery Care & Rehab'
]





export default function SupportCards() {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-6 mt-8">
      {cards.map((c) => (
        <div key={c} className="bg-white rounded-lg shadow p-6 text-center">
          <div className="w-14 h-14 mx-auto bg-teal-50 rounded mb-4">icon</div>
          <h4 className="text-teal-700 font-semibold">{c}</h4>
          <p className="text-sm text-gray-600 mt-2">Short blurb</p>
        </div>
      ))}
    </div>
  )
}
