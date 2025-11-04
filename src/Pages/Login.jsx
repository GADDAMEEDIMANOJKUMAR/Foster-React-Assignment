import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../Components/InputField'

export default function Login(){
  const [mobile,setMobile] = useState('')
  const [error,setError] = useState('')
  const navigate = useNavigate()

  function submit(e){
    e.preventDefault()
    const digits = mobile.replace(/\D/g,'')
    if(digits.length !== 10){
      setError('Enter a 10-digit mobile number')
      return
    }
    setError('')
    navigate('/otp', { state: { mobile: `+91${digits}` } })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <form onSubmit={submit} className="w-full max-w-sm bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Sign in with mobile</h2>
        <InputField label="Mobile number" value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="9876543210" />
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded">Send OTP</button>
        <p className="text-sm text-gray-500 mt-3">Demo OTP: <strong>123456</strong></p>
      </form>
    </div>
  )
}
