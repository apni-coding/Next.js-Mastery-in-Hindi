'use client'

import { useEffect, useState } from "react";

export default function ProductList() {

    const [products, setProducts] = useState([])

    useEffect(() => {
        getProducts()
    }, [])

    const getProducts = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');

            if (response.status === 200) {
                const data = await response.json();
                setProducts(data);
            } else {
                throw new Error("Failed to fetch product")
            }
        } catch (error) {
            console.error(error.message)
        }
    }
    return (
        <div>
            <h1>Product list</h1>
            {
                products.map((i) => (
                    <div key={i.id}>
                        <h3>{i.title}</h3>
                        <p>{i.body}</p>
                        <hr />
                    </div>
                ))
            }
        </div>
    )
}
