import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
import { setProducts } from '../redux/features/products/productSlice'
import { productsArray } from '../assets/products'
import Filter from '../components/Filter'
import { SelectfilterProducts } from '../redux/Selectors/filterSelector'
import CartSidebar from '../components/CartSidebar'

const Home = () => {
  const products = useSelector(SelectfilterProducts)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(setProducts(productsArray))
  }, [])
  return (
    <div className='bg-[#FFFDD0] min-h-screen p-6 flex gap-5 ' >
      <div className=' w-1/4  p-2 rounded-xl ' >
        <Filter />
      </div>
      
      <div className=' w-3/4 grid grid-cols-1 md:grid-cols-2 sm:grid-cols-2 gap-5' >
        {products.length === 0 ? (
          <div className='col-span-full flex flex-col items-center justify-center py-10' >
            <p className='text-5xl' >😕</p>
            <h2 className='text-2xl mt-2 font-bold ' >No products available</h2>
          </div>
        ) : (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>

      <div className=' w-1/4 ' >
        <CartSidebar/>
      </div>
    </div>
  )
}

export default Home