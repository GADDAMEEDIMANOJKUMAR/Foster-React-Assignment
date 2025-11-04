import React from 'react'

export default function InputField({label, ...props}) {
  return (
    <label className="block">
      {label && <div className="mb-1 text-sm text-gray-600">{label}</div>}
      <input {...props} className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring" />
    </label>
  )
}
