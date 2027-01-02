
import React from 'react'
import AddToCartButton from '../components/AddToCartButton'
import styles from './product.module.css'


export default function ProductsPage() {
    console.log('Product server component', styles)
    
  return (
    <div className={styles.card}>=
      <h1>Product page</h1>
      <AddToCartButton data={[1,2,3]}/>
    </div>
  )
}
