import { ShoppingCart, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <div className="h-screen bg-[#0A0A0A] text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">

        {/* Floating cart icon */}
        <div className="relative mx-auto w-28 h-28 mb-8">
          <div className="absolute inset-0 rounded-full bg-green-500/20 blur-2xl" />

          <div className="relative w-full h-full rounded-full border border-zinc-700 bg-zinc-900 flex items-center justify-center shadow-2xl shadow-black/40">
            <ShoppingCart size={42} className="text-green-400" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-extrabold tracking-tight mb-3">
          Your cart feels light
        </h2>

        {/* Subtext */}
        <p className="text-zinc-400 leading-relaxed text-base mb-8">
          Nothing is waiting here yet. Add fresh fruits, vegetables, dairy,
          snacks, and everyday essentials to get started.
        </p>

        {/* Features */}
        {/* <div className="flex items-center justify-center gap-4 text-sm text-zinc-500 mb-8 flex-wrap">
          <div className="flex items-center gap-1">
            <Sparkles size={16} className="text-green-400" />
            Fresh products
          </div>

          <div className="w-1 h-1 rounded-full bg-zinc-700" />

          <div>10 min delivery</div>

          <div className="w-1 h-1 rounded-full bg-zinc-700" />

          <div>Secure checkout</div>
        </div> */}

        {/* CTA */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 h-12 px-6 rounded-2xl bg-green-500 text-black font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-green-500/25"
        >
          Start Shopping
          <ArrowRight size={18} />
        </Link>

        {/* Tiny note */}
        <p className="text-zinc-600 text-sm mt-6">
          QuickCart • Groceries in minutes
        </p>
      </div>
    </div>
  );
};

export default EmptyCart;