import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="bg-white shadow-sm py-3 px-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src="public\Foster-logo.svg" alt="fastor" className="h-8 w-auto"/>
        <span className="font-semibold text-lg">Fastor</span>
      </div>
      <nav>
        <Link to="/restaurants" className="text-sm text-gray-600 hover:text-gray-900">Restaurants</Link>
      </nav>
    </header>
  )
}
