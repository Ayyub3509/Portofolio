import React from 'react'

export default function page() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-900">
            <div>
                <div className="text-3xl text-white p-4 mb-6 font-bold ">Dasbor Monitoring Jaringan
                </div>
                <p className="text-gray-500">Status koneksi internet dan perangkat lokal secara real-time.</p>
            </div>
            <div className='bg-gray-800 rounded-md h-10 w-315 mr-4'>
            </div>
            <div className="grid grid-cols-4 gap-1 my-4 mt-4 ml-12">
                <div className='bg-gray-800 w-2xs h-20 rounded-md'></div>
                <div className='bg-gray-800 w-2xs h-20 rounded-md'></div>
                <div className='bg-gray-800 w-2xs h-20 rounded-md'></div>
                <div className='bg-gray-800 w-2xs h-20 rounded-md'></div>
            </div>
            <div className='grid grid-cols-2 gap-8 mt-4 ml-4'>
                <div className='bg-gray-800 w-150 h-96 rounded-md'></div>
                <div className='bg-gray-800 w-40 h-96 rounded-md'></div>
            </div>
        </div>
        
    )
}