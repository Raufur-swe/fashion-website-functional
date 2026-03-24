
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decressqty, incressQty, removeCart } from '../redux/features/cart/cartSlice';
import {  SelectCartTotal, SelectTotalqty } from '../redux/Selectors/CartTotalSelector';

const CartSidebar = () => {
  
  const totalPrice = useSelector(SelectCartTotal)
  const totalQty = useSelector(SelectTotalqty)

  const dispatch = useDispatch();
  // getting data from store
  const {cartItem } = useSelector((state)=>state.cartData)
 return (
    <div className="fixed right-0 top-0 h-screen w-[320px] bg-gray-50 shadow-lg flex flex-col z-50">
      
      {/* Header */}
      <div className="p-4 border-b font-semibold text-lg">
        Cart ({totalQty})
      </div>

      {/* Scrollable Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {cartItem.length === 0 ? (
          <p className="text-center text-gray-400">No items in cart</p>
        ) : (
          cartItem.map((item) => (
            <div
              key={item.id}
              className="bg-white p-3 rounded-xl shadow-sm"
            >
              {/* Image + Name */}
              <div className="flex gap-3">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded-md"
                />

                <div className="flex flex-col justify-between">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-gray-500 text-sm">৳ {item.price}</p>
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-2 text-sm text-gray-600">
                Qty: {item.quantity}
              </div>

              {/* Buttons */}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => dispatch(decressqty(item.id))}
                  className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300"
                >
                  -
                </button>

                <button
                  onClick={() => dispatch(incressQty(item.id))}
                  className="px-3 py-1 bg-gray-800 text-white rounded-md hover:bg-gray-700"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch(removeCart(item.id))}
                  className="px-3 py-1 bg-gray-800 text-white rounded-md hover:bg-gray-700"
                >
                  remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Summary */}
      <div className="border-t p-4 bg-white">
        <div className="flex justify-between text-sm mb-1">
          <span>Total Items:</span>
          <span>{totalQty}</span>
        </div>
 
        <div className="flex justify-between font-semibold text-lg">
          <span>Total Price:</span>
          <span>৳ {totalPrice}</span>
        </div>

        <button className="mt-3 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartSidebar