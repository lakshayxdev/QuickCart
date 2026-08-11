import { ShoppingCart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-7 sm:px-6 lg:px-8 py-6">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <ShoppingCart className="text-green-400" size={22} />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">
                  QuickCart
                </h3>
                <p className="text-xs text-zinc-500">
                  Groceries in minutes
                </p>
              </div>
            </div>

            <p className="text-zinc-400 max-w-md leading-relaxed">
              Fast, fresh and reliable grocery delivery. Shop fruits, vegetables,
              dairy, snacks and everyday essentials with a smooth and modern
              shopping experience.
            </p>

            {/* Socials */}
            {/* <div className="flex items-center gap-3 mt-6">
              {[Instagram, Twitter,  Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shop</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Categories</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cart</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© 2026 QuickCart. All rights reserved.</p>

         
        </div>

      </div>
    </footer>
  );
};

export default Footer;