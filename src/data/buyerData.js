// Fictional farmers and offers for the competition. No real identities or prices.
import { demoListings } from './marketData.js'

const farmers = [
  { id: 'farmer-1', name: 'Abdul Karim', nameBn: 'আব্দুল করিম' },
  { id: 'farmer-2', name: 'Rahima Begum', nameBn: 'রহিমা বেগম' },
  { id: 'farmer-3', name: 'Mizanur Rahman', nameBn: 'মিজানুর রহমান' },
  { id: 'farmer-4', name: 'Salma Akter', nameBn: 'সালমা আক্তার' },
  { id: 'farmer-5', name: 'Jamal Hossain', nameBn: 'জামাল হোসেন' },
  { id: 'farmer-6', name: 'Nasima Khatun', nameBn: 'নাসিমা খাতুন' },
]

const offers = [...demoListings,
  { id:'demo-4', crop:'Potato', district:'Rajshahi', upazila:'Godagari', quantity:400, price:24, date:'', demo:true },
  { id:'demo-5', crop:'Tomato', district:'Chattogram', upazila:'Patiya', quantity:180, price:42, date:'', demo:true },
  { id:'demo-6', crop:'Brinjal', district:'Khulna', upazila:'Dumuria', quantity:160, price:35, date:'', demo:true },
]

export const buyerDemoListings = offers.map((offer, index) => ({ ...offer, farmer: farmers[index], source:'demo' }))
