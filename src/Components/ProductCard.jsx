import { ShoppingCart } from "lucide-react";
import MyCartStore from "../Global_State/Zustand";
import { Plus } from 'lucide-react';
import { Minus } from 'lucide-react';
import React from "react";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const addItem=MyCartStore((state) => state.addItem);
  // const cart=MyCartStore((state) => state.cart);
  const decreaseQty=MyCartStore((state) => state.decreaseQty);
  const increaseQty=MyCartStore((state) => state.increaseQty);
  // const cartItem=cart.find((item) => item.id === product.id);
  const cartItem = MyCartStore((state) => state.cart.find((item) => item.id === product.id));
    
  return (
    <div className="group rounded-3xl border border-zinc-800 bg-[#111111] p-4 hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/20">

      {/* Image Placeholder */}
     <div className="aspect-square rounded-2xl bg-zinc-900 overflow-hidden mb-4 border border-zinc-800">
  <img
    src={product.image}
    alt={product.name}
    loading="lazy"
    decoding="async"
    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
  />
</div>

      {/* Category */}
      <p className="text-xs text-zinc-500 mb-1 uppercase tracking-wide">
        {product.category}
      </p>

      {/* Name */}
      <h3 className="font-semibold text-white leading-snug line-clamp-2 min-h-[44px]">
        {product.name}
      </h3>

      {/* Quantity */}
      <p className="text-sm text-zinc-400 mt-2">
        {product.quantity}
      </p>

      {/* Price + Button */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="font-bold text-lg text-white">
            ₹{product.price}
          </p>
          <p className="text-xs text-green-400 font-medium">
            10 min
          </p>
        </div>

       {!cartItem ? (
  <button
    onClick={() => {
  addItem(product);
  toast.success(`${product.name} added to cart`);
} }
    className="h-10 px-5 rounded-full border border-green-500 text-green-400 font-semibold text-sm hover:bg-green-500 hover:text-black transition-all duration-200"
  >
    ADD
  </button>
) : (
  <div className="flex items-center justify-between w-20 h-10 md:w-28 rounded-full bg-green-500 text-black font-bold overflow-hidden">
    <button
      onClick={() => decreaseQty(product.id)}
      className="w-9 h-full flex items-center justify-center hover:bg-black/10 transition-colors"
    >
      <Minus size={15} />
    </button>

    <span className="text-sm font-extrabold">
      {cartItem.qty}
    </span>

    <button
      onClick={() => increaseQty(product.id)}
      className="w-9 h-full flex items-center justify-center hover:bg-black/10 transition-colors"
    >
      <Plus size={15} />
    </button>
  </div>
)}

      </div>
    </div>
  );
};

export default React.memo(ProductCard);