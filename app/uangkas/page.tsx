import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <>
        <nav className="bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <div className="text-white text-lg font-bold">
                            <Link href="/">Uang Kas</Link>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <Link href="/" className="text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                            <Link href="/about" className="text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium">About</Link>
                            <Link href="/uangkas" className="text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium">Uang Kas</Link>
                        </div>
                    </div>
                </div>

            </div>
        </nav>
        </>
    );
};
export default Navbar;