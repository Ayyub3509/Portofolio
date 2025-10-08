import React from 'react'

export default function page() {
  return (
    <div>
      <div className="bg-gray-100 min-h-screen">
        <nav className="w-full bg-white p-4 text-white flex justify-between items-center">
          <div className="font-bold text-lg text-black">SMK TELKOM MAKASSAR</div>
          <ul className="flex space-x-10 text-black font-semibold">
            <li><a href="#" className="hover:underline">Al Ayyubi</a></li>
          </ul>
        </nav>
        <div className="grid-cols-3 gap-4 p-4">
          <div className='grid grid-cols-3 gap-4'>
            <div className="">
              <div className="bg-purple-100 w-full h-5 rounded-t-xl"></div>
              <div className="bg-white w-full h-20 rounded-b-xl"></div>
            </div>
            <div className='bg-white w-full h-25 rounded-xl'></div>
            <div className="">
              <div className="bg-purple-100 w-full h-5 rounded-t-xl"></div>
              <div className="bg-white w-full h-200 rounded-b-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
