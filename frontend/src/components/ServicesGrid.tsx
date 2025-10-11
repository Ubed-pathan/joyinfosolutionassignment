import React from 'react'

const items = [
  'Orthopedic Surgery',
  'Cardiac & Thoracic Surgery',
  'Bariatric Surgery',
  'Cosmetic & Plastic Surgery',
  'ENT Surgery',
  'Urology Surgery',
  'Dermatology Surgery',
  'General Surgery',
  'Neurosurgery',
  'Ophthalmology Surgery',
  'Gynecological Surgery'
]

export default function ServicesGrid() {
  return (
    <div className="grid md:grid-cols-3 gap-6 mt-8 max-w-6xl mx-auto">
      {items.map((it) => (
        <div key={it} className="flex bg-white shadow rounded-lg p-4 gap-4 items-center">
          <div className="w-20 h-20 bg-teal-50 rounded-md flex items-center justify-center">img</div>
          <div>
            <h4 className="text-teal-700 font-semibold">{it}:</h4>
            <p className="text-gray-600 text-sm">Short description of {it.toLowerCase()}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
