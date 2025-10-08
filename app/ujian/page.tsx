import React from 'react';
import Ujian from './ujian_544241080'

export default function page() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-200 to-purple-200">
            <Ujian />
            <div className="grid grid-cols-2 gap-8">
                <div className="bg-white shadow-xl rounded-2xl p-10 w-64 h-50 flex flex-col items-center">
                    <h1 className="text-xl font-bold mb-2">Card 1</h1>
                </div>
                <div className="bg-white shadow-xl rounded-2xl p-10 w-64 flex flex-col items-center">
                    <h1 className="text-xl font-bold mb-2">Card 2</h1>
                </div>
            </div>
            <div className="absolute bottom-20 grid grid-cols-3 gap-20">
                <div className="bg-white shadow-xl rounded-2xl p-10 w-64 h-50 flex flex-col items-center">
                    <h1 className="text-xl font-bold mb-2">Card 3</h1>
                </div>
                <div className="bg-white shadow-xl rounded-2xl p-10 w-64 flex flex-col items-center">
                    <h1 className="text-xl font-bold mb-2">Card 4</h1>
                </div>
                <div className="bg-white shadow-xl rounded-2xl p-10 w-64 flex flex-col items-center">
                    <h1 className="text-xl font-bold mb-2">Card 5</h1>
                </div>
            </div>
    </div>
    )
}
