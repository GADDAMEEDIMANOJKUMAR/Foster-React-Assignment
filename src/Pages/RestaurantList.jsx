import React, {useEffect, useState} from 'react'
import { fetchRestaurants } from '../api/apiService'
import RestaurantCard from '../Components/RestaurantCard'

export default function RestaurantList(){
  const [list,setList] = useState([])
  const [loading,setLoading] = useState(true)

  useEffect(()=>{
    fetchRestaurants().then(data => { setList(data); setLoading(false) })
  },[])

  if(loading) return <div className="p-8 text-center">Loading...</div>

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Nearby restaurants</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {list.map(r => <RestaurantCard key={r.id} r={r} />)}
      </div>
    </div>
  )
}
