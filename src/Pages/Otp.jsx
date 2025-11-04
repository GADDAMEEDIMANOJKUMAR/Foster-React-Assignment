import React, {useState} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const HARDCODED = '123456'

export default function Otp(){
  const [otp,setOtp] = useState('')
  const [error,setError] = useState('')
  const loc = useLocation()
  const nav = useNavigate()
  const mobile = loc.state?.mobile ?? ''

  function submit(e){
    e.preventDefault()
    const digits = otp.replace(/\D/g,'')
    if(digits.length !== 6){ setError('Enter 6-digit OTP'); return }
    if(digits !== HARDCODED){ setError('Incorrect OTP'); return }
    localStorage.setItem('isAuthenticated','true')
    localStorage.setItem('mobile', mobile)
    nav('/restaurants')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <form onSubmit={submit} className="w-full max-w-sm bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold">Enter OTP</h2>
        <p className="text-sm text-gray-500">OTP sent to <strong>{mobile || 'your number'}</strong></p>
        <input inputMode="numeric" value={otp} onChange={e=>setOtp(e.target.value)} maxLength={6}
               className="mt-3 w-full px-3 py-2 border rounded" placeholder="123456"/>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded">Verify</button>
        <p className="text-xs text-gray-400 mt-2">Demo OTP is <strong>{HARDCODED}</strong></p>
      </form>
    </div>
  )
}
