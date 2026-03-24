import { createSlice } from "@reduxjs/toolkit"
import { act } from "react";

const initialState = {
    cartItem: [],
    totalPrice: 0,
    totalQuantity: 0,
}

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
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

        removeCart: (state, action) => {
            state.cartItem = state.cartItem.filter(item => item.id !== action.payload.id);
        },

        incressQty: (state, action) => {
            const exist = state.cartItem.find(item => item.id === action.payload.id);
            if (exist) {
                exist.quantity += 1;
            }
        },
        decressqty: (state, action) => {
            const exist = state.cartItem.find(item => item.id === action.payload.id);
            if (exist) {
                if (exist.quantity > 1) {
                    exist.quantity -= 1
                } else {
                    // If quantity is 1, remove the item from the cart
                    state.cartItem = state.cartItem.fillter(item => item.id !== action.payload.id
                    )
                }
            }
        }
    }
})

export const { addCart, removeCart, incressQty, decressqty } = cartSlice.actions;
export default cartSlice.reducer;