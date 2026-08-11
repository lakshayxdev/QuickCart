import { CheckCircle2, ArrowRight, ShoppingBag } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import MyCartStore from "../Global_State/Zustand";
import { useEffect } from "react";

const OrderSuccess = () => {
    const clearCart = MyCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);
      const location = useLocation();

  const orderId = location.state?.orderId || "QC0E7D8610";

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center px-8">
      <div className="max-w-md w-full text-center">

        <div className="relative mx-auto w-28 h-28 mb-8">
          <div className="absolute inset-0 rounded-full bg-green-500/20 blur-2xl" />

          <div className="relative w-full h-full rounded-full bg-zinc-900 border border-green-500/20 flex items-center justify-center">
            <CheckCircle2 size={52} className="text-green-400" />
          </div>
        </div>

        <h1 className=" text-2xl md:text-3xl font-extrabold mb-3">
          Order placed successfully
        </h1>

        <p className="text-zinc-400 leading-relaxed mb-6">
          Your groceries are being prepared and will reach you shortly.
        </p>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 mb-8">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400">Order ID</span>
            <span className="font-semibold text-white">{orderId}</span>
          </div>

          <div className="my-3 border-t border-zinc-800" />

          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400">Estimated delivery</span>
            <span className="font-semibold text-green-400">10–15 min</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="h-12 rounded-2xl bg-green-500 text-black font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/cart"
            className="h-12 rounded-2xl border border-zinc-700 bg-zinc-900 text-white font-semibold flex items-center justify-center gap-2 hover:border-zinc-600"
          >
            <ShoppingBag size={18} />
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;