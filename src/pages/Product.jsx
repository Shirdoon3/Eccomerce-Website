import React from 'react'
import Search from '../components/products/Search'
import ProductList from '../components/products/ProductList'
import ProductModal from '../components/modal/ProductModal'

const Product = () => {
  return (
    <div>
      <Search />
      <ProductList  />
      <ProductModal />
    </div>
  )
}

export default Product