// src/api/apiService.js

import { restaurants } from './mockData'

// ✅ Fetch all restaurants (simulate API call)
export const fetchRestaurants = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(restaurants)
    }, 500) // Simulate API delay
  })
}

// ✅ Fetch a single restaurant by ID
export const fetchRestaurantById = (id) => {
  return new Promise((resolve, reject) => {
    const restaurant = restaurants.find((r) => r.id === Number(id))
    setTimeout(() => {
      if (restaurant) resolve(restaurant)
      else reject('Restaurant not found')
    }, 500)
  })
}
