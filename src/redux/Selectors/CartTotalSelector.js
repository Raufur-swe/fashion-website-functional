import { createSelector } from "reselect";

export const selectCartItem = (state)=>state.cartData.cartItem;

// createSelector takes two arguments: an array of input selectors and a result function. The input selectors are functions that extract specific pieces of state from the Redux store, while the result function computes a derived value based on the outputs of the input selectors. In this case, we have one input selector (selectCartItem) that retrieves the cart items from the state, and the result function calculates the total price by iterating over each cart item and summing up the product of its price and quantity. The resulting total price is then returned as the output of the SelectCartTotal selector.


// calculate the total price of items in the cart by multiplying the price of each item by its quantity and summing them up.
export const SelectCartTotal = createSelector(
    [selectCartItem],
    (cartItem)=>
        cartItem.reduce((total , item)=>total + item.price * item.quantity,0)
);

// calculate total qty

export const SelectTotalqty = createSelector(
    [selectCartItem],
    (cartItem)=>
        cartItem.reduce((total , item)=>total + item.quantity , 0)
)

