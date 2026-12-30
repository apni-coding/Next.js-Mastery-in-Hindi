
import React from 'react'
import AddToCartButton from '../components/AddToCartButton'

export default function ProductsPage() {
    console.log('Product server component')
    
  return (
    <div>
      <h1>Product page</h1>
      <AddToCartButton data={[1,2,3]}/>
    </div>
  )
}
