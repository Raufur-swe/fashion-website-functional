import React from 'react'
import { useDispatch } from 'react-redux'
import { clearFilter, setPriceRange } from '../redux/features/products/productSlice'

const Filter = () => {
 
 const dispatch = useDispatch()
    return (
    <div className='flex flex-col gap-2 ' >
        <button className='px-4 py-2 bg-amber-300 rounded-2xl cursor-pointer'
        onClick={()=>dispatch(setPriceRange([0,100]))}
        >
            0-100
        </button>
        <button className='px-4 py-2 bg-amber-300 rounded-2xl cursor-pointer'
        onClick={()=>dispatch(setPriceRange([100,500]))}
        >
            100-500
        </button>
        <button className='px-4 py-2 bg-amber-300 rounded-2xl cursor-pointer'
        onClick={()=>dispatch(setPriceRange([500,1000]))}
        >
            500-1000
        </button>
        <button className='px-4 py-2 bg-amber-300 rounded-2xl cursor-pointer'
        onClick={()=>dispatch(setPriceRange([1000,2500]))}
        >
            1000-2500
        </button>
        <button className='px-4 py-2 bg-amber-300 rounded-2xl cursor-pointer'
        onClick={()=>dispatch(clearFilter())}
        >
            Show-all
        </button>
    </div>
  )
}

export default Filter