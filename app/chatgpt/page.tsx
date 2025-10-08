import React from 'react'

export default function page() {
  return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-200 to-purple-200">
      <div className="bg-white shadow-xl rounded-2xl p-60 w-100">
        <h1 className="text-2xl font-bold text-center mb-4">Kalkulator</h1>

        <div className="bg-gray-100 rounded-lg p-3 mb-4 text-right">
          <div className="text-gray-500 text-sm">69+67</div>
          <div className="text-2xl font-bold">41</div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-2">
          <button className="col-span-2 bg-red-500 text-white p-3 rounded-lg">C</button>
          <button className="bg-yellow-400 text-white p-3 rounded-lg">delete</button>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-2">
          <button className="bg-gray-200 p-3 rounded-lg">7</button>
          <button className="bg-gray-200 p-3 rounded-lg">8</button>
          <button className="bg-gray-200 p-3 rounded-lg">9</button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button className="bg-gray-200 p-3 rounded-lg">7</button>
          <button className="bg-gray-200 p-3 rounded-lg">8</button>
          <button className="bg-gray-200 p-3 rounded-lg">9</button>
        </div>
      </div>
    </div>
  )
}
