import { ShoppingCart } from "lucide-react";
import MyCartStore from "../Global_State/Zustand";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
 
  const cart=MyCartStore((state) => state.cart);
  const navigate=useNavigate();
  return (
    <nav className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-zinc-800 px-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Left - Logo */}
        <div className="flex items-center gap-2">
         <div className="w-11 h-11 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <ShoppingCart className="text-green-400" size={22} />
              </div>

          <span className="text-xl md:text-2xl font-bold tracking-tight text-white">
            QuickCart
          </span>
        </div>

        {/* Center - Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            className="text-zinc-400 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            Home
          </a>

          <a
            href="#products"
            className="text-zinc-400 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            Products
          </a>

          <a
            href="#categories"
            className="text-zinc-400 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            Categories
          </a>
        </div>

        {/* Right - Cart */}
        <button onClick={() => {navigate("/cart")}} className="relative w-11 h-11 rounded-2xl border border-zinc-800 bg-zinc-900 flex items-center justify-center text-white hover:border-zinc-600 hover:bg-zinc-800 transition-all duration-200 shadow-lg">
          <IoCartOutline size={25} />

          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-green-500 text-black text-[10px] flex items-center justify-center font-bold border border-[#0A0A0A]">
            {cart.length}
          </span>
        </button>

      </div>
    </nav>
  );
};

export default Navbar;