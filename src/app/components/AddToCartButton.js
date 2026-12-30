'use client'

import { useEffect } from 'react'

export default function AddToCartButton({data}) {
    console.log('Client component render', data)

    useEffect(() => {
        console.log('Client component useEffect')
    }, [])

    return (
        <button onClick={() => console.log('Button clicked')}>
            Add to Cart
        </button>
    )
} 