import { notFound } from "next/navigation";

export default async function ProductDetailPage({params}){

    const products = [
        {
            id:1,
            name:"laptop",
            price:50000
        },
        {
            id:2,
            name:"mobile",
            price:25000
        }
    ]
    const {id} = await params;
    const product = products.find((i)=> i.id == id) 

    if(!product){
        notFound()
    }
    return(
        <>
        <h1>Product Detail Page: {id}</h1>
        <h2>{product.name}</h2>
        <h2>{product.price}</h2>
        </>
    )
}
// http://localhost:3000/users/101/post/44
