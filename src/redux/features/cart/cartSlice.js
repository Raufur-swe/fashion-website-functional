import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    cartItem: [], // initially cart empty

}

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        //adding
        addCart: (state, action) => {
            const exist = state.cartItem.find(item => item.id === action.payload.id);
            if (exist) {
                exist.quantity += 1;
            } else {
                state.cartItem.push({
                    ...action.payload,
                    quantity: 1,
                })
            }
            
        },
// removing
        removeCart: (state, action) => {
            state.cartItem = state.cartItem.filter(item => item.id !== action.payload);
        },

        // incressing
        incressQty: (state, action) => {
            const exist = state.cartItem.find(item => item.id === action.payload);
            if (exist) {
                exist.quantity += 1;
            }
        },
        // decressing
        decressqty: (state, action) => {
            const exist = state.cartItem.find(item => item.id === action.payload);
            if (exist) {
                if (exist.quantity > 1) {
                    exist.quantity -= 1
                } else {
                    // If quantity is 1, remove the item from the cart
                    state.cartItem = state.cartItem.filter(item => item.id !== action.payload
                    )
                }
            }
        }
    }
})

export const { addCart, removeCart, incressQty, decressqty } = cartSlice.actions;
export default cartSlice.reducer;