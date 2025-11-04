import React from 'react'
import { Link } from 'react-router-dom'

export default function RestaurantCard({r}) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm">
      <img src={r.image} alt={r.name} className="w-full h-40 object-cover"/>
      <div className="p-3">
        <h3 className="font-semibold">{r.name}</h3>
        <p className="text-sm text-gray-500">{r.cuisine} • {r.rating} ⭐</p>
        <Link to={`/restaurants/${r.id}`} className="text-sm mt-2 inline-block text-indigo-600">View</Link>
      </div>
    </div>
  )
}
