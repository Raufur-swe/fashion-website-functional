import { createSlice } from "@reduxjs/toolkit"

const initialState={
    products : [], // initially empty
    priceRange :null, // for filter products upon price range
    
}

const productSlice = createSlice({
    name : "products",
    initialState,
    reducers:{
        setProducts:(state , action)=>{
            state.products = action.payload
        },
        setPriceRange:(state , action)=>{
            state.priceRange = action.payload
            // logics in selector folder
        },
        clearFilter:(state , action)=>{
            state.priceRange = null // back to all products
        }
    }
})

export const {setProducts , setPriceRange, clearFilter} = productSlice.actions
export default productSlice.reducer