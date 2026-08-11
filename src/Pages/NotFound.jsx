import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">

        {/* Floating Icon */}
        <div className="relative mx-auto w-24 h-24 mb-8">
          <div className="absolute inset-0 rounded-full bg-green-500/20 blur-2xl" />
          <div className="relative w-full h-full rounded-full border border-zinc-700 bg-zinc-900 flex items-center justify-center shadow-2xl shadow-black/40">
            <ShoppingCart size={36} className="text-green-400" />
          </div>
        </div>

        {/* 404 */}
        <h1 className="text-7xl font-black tracking-tight text-white mb-2">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-3">
          Page not found
        </h2>

        {/* Description */}
        <p className="text-zinc-400 leading-relaxed mb-8">
          Looks like the page you’re trying to reach doesn’t exist or has been
          moved. Let’s get you back to shopping fresh groceries and essentials.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="h-12 px-6 rounded-2xl bg-green-500 text-black font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-green-500/25"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <Link
            to="/cart"
            className="h-12 px-6 rounded-2xl border border-zinc-700 bg-zinc-900 text-white font-semibold flex items-center justify-center gap-2 hover:border-zinc-600 hover:bg-zinc-800 transition-all duration-200"
          >
            <ShoppingCart size={18} />
            View Cart
          </Link>
        </div>

        {/* Footer note */}
        <p className="text-zinc-600 text-sm mt-8">
          QuickCart • Fast delivery • Fresh products
        </p>
      </div>
    </div>
  );
};

export default NotFound;