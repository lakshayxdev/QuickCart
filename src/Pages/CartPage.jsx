import { Minus, Plus, ShoppingBag } from "lucide-react";
import { MoveRight } from 'lucide-react';
import MyCartStore from "../Global_State/Zustand";
import { ShoppingCart } from "lucide-react";
import { ReceiptText } from 'lucide-react';
import { MdDeliveryDining } from "react-icons/md";
import { Wallet } from 'lucide-react';
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import EmptyCart from "./EmptyCart";
import toast from "react-hot-toast";


const CartPage = () => {

    const cart = MyCartStore((state) => state.cart);
    const length=cart.length;
    const increaseQty=MyCartStore((state) => state.increaseQty);
    const decreaseQty=MyCartStore((state) => state.decreaseQty);
    const removeItem=MyCartStore((state) => state.removeItem);

    const subTotal=cart.reduce((total,item) => {
        return total+(item.price*item.qty);
    }, 0);

    const deliveryFee=29;
    const platformFee=5;
    const grandTotal=subTotal+deliveryFee+platformFee;

    const navigate=useNavigate();

    if (cart.length === 0) {
  return (
    <EmptyCart />
  );
}

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight flex items-center justify-center gap-1">
              <IoCartOutline size={40}/>
              Your Cart
            </h1>
            <p className="text-zinc-400 mt-1">
              {length} items in your cart
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300">
            <ShoppingBag size={16} />
            Ready for checkout
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">

          {/* Left - Cart Items */}
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-zinc-800 bg-[#111111] p-5 shadow-lg shadow-black/20"
              >
                <div className="flex gap-4">

                  {/* Image Placeholder */}
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shrink-0">
                     <img
                       src={item.image}
                       alt={item.name}
                       className="w-full h-full object-cover"
                     />
                     </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-lg leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-sm text-zinc-400 mt-1">
                          {item.quantity}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-lg">
                          ₹{item.price}
                        </p>
                        <p className="text-xs text-green-400 mt-1">
                          10 min
                        </p>
                      </div>
                    </div>

                    {/* Bottom Row */}
                    <div className="mt-5 flex items-center justify-between">
                      <button  onClick={() => {
    removeItem(item.id);
    toast.success(`${item.name} removed`);
  }} className="text-sm text-zinc-400 hover:text-red-400 transition-colors">
                        Remove
                      </button>

                      {/* Counter */}
                      <div className="flex items-center justify-between w-24 h-10 md:w-32  rounded-full bg-green-500 text-black font-bold overflow-hidden shadow-lg shadow-green-500/20">
                        <button onClick={() => {decreaseQty(item.id)}} className="w-10 h-full flex items-center justify-center hover:bg-black/10 transition-colors">
                          <Minus size={16} />
                        </button>

                        <span className="text-sm font-extrabold">
                          {item.qty}
                        </span>

                        <button onClick={() => {increaseQty(item.id)}} className="w-10 h-full flex items-center justify-center hover:bg-black/10 transition-colors">
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Order Summary */}
          <div className="lg:sticky lg:top-24 h-fit rounded-3xl border border-zinc-800 bg-[#111111] p-6 shadow-2xl shadow-black/30">
            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="flex items-center justify-center gap-1">
                  <ReceiptText size={15}/>
                  Subtotal
                  </span>
                <span className="text-white font-medium">₹{subTotal}</span>
              </div>

              <div className="flex items-center justify-between text-zinc-400">
                <span className="flex items-center justify-center gap-1">
                  <MdDeliveryDining size={15}/>
                  Delivery fee
                  </span>
                <span className="text-white font-medium">₹29</span>
              </div>

              <div className="flex items-center justify-between text-zinc-400">
                <span className="flex items-center justify-center gap-1">
                  <Wallet size={15}/>
                  Platform fee
                  </span>
                <span className="text-white font-medium">₹5</span>
              </div>

            </div>

            <div className="my-6 border-t border-zinc-800" />

            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-zinc-400">Total</p>
                <p className="text-2xl font-extrabold">₹{grandTotal}</p>
              </div>

              <div className="text-right text-xs text-zinc-400">
                <p>Estimated delivery</p>
                <p className="text-green-400 font-semibold mt-1">10–15 min</p>
              </div>
            </div>

            <button onClick={() => {navigate("/checkout")}} className="flex items-center justify-center gap-2 w-full h-12 rounded-full bg-green-500 text-black font-bold text-sm shadow-lg shadow-green-500/25 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200">
              Proceed to Checkout
              <MoveRight size={18}/>
            </button>

            <p className="text-xs text-zinc-500 text-center mt-4 leading-relaxed">
              By proceeding, you agree to our Terms & Conditions and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;