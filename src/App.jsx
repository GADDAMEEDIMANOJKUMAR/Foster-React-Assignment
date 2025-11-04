import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './Components/Header'
import Login from './Pages/Login'
import Otp from './Pages/Otp'
import RestaurantList from './Pages/RestaurantList'
import RestaurantDetail from './Pages/RestaurantDetail'

function Protected({ children }){
  const isAuth = localStorage.getItem('isAuthenticated') === 'true'
  return isAuth ? children : <Navigate to="/login" replace />
}

export default function App(){
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/restaurants" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/restaurants" element={<Protected><RestaurantList /></Protected>} />
        <Route path="/restaurants/:id" element={<Protected><RestaurantDetail /></Protected>} />
      </Routes>
    </div>
  )
}
