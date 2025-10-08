'use client';
import React from 'react';
import Image from 'next/image';
import Buku from '../blog/blog.jpg';
import { useEffect } from 'react';


export default function page() {
    console.log(Buku);
    useEffect(() => {
        console.log('Blog page mounted')}, []);
    return (
        <div>
            <h1>Blog Page</h1>
            <p>This is the Blog page of our application.</p>
            <Image src="/blog/blog.jpg" alt="Blog Image" width={500} height={300} />
        </div>
    );
}