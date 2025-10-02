'use client'

import { useState } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-4xl font-bold mb-8">Amazing Counter</h1>
        
        <div className="text-6xl font-bold mb-8 text-blue-600">
          {count}
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setCount(count + 1)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600"
          >
            Add +1
          </button>
          
          <button 
            onClick={() => setCount(0)}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600"
          >
            Reset
          </button>
          
          <button 
            onClick={() => setCount(count - 1)}
            className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600"
          >
            Subtract -1
          </button>
        </div>
      </div>
    </div>
  )
}