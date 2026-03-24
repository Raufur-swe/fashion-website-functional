import React from "react"
import { useDispatch } from "react-redux"
import { addCart } from "../redux/features/cart/cartSlice";

const ProductCard = ({ product }) => {
 
 // addto cart
 const dispatch = useDispatch();

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 hover:shadow-xl transition duration-300">
      
      {/* Image */}
      <div className="w-full h-48 overflow-hidden rounded-xl">
        <img
          src={product.img}
          alt={product.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Info */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <p className="text-sm text-gray-500 capitalize">
          {product.category}
        </p>
        <p className="text-xl font-bold mt-2 text-green-600">
          ৳ {product.price}
        </p>
      </div>

      {/* Button */}
      <button
        onClick={()=>dispatch(addCart(product))}
        className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard