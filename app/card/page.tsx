'use effect';
import React from 'react';
import Image from 'next/image';
import Buku from '../blog/blog.jpg';

export default function page() {
    return (
        <div >
            <div className="w-65 h-200 bg-gradient-to-br from-black-400 to-amber-50  p-5 border-r border-gray-200">
            <div className="mb-7">
                <h2 className="text-lg font-semibold text-gray-700 mb-4">
                    Contoh
                </h2>
            </div>
            <div>
                <h2 className="text-lg font-semibold text-gray-700 mb-4">
                    Contoh
                </h2>
            </div>
            <div><h1>Blog Page</h1>
                <p>ini card</p>
            </div>
            </div>
            <div className='border-2 border-gray-500 p-4 flex gap-4 display-flex justify-content-center'>
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
            </div>
            <div className='border-2 border-gray-500 p-4 flex gap-4'>
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
            </div>
            <div className='border-2 border-gray-500 p-4 flex gap-4'>
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
                <Image src={Buku} alt="Blog Image" width={50} height={30} />
            </div>
        </div>

    );
};