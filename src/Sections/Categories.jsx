import {
  Apple,
  Carrot,
  Milk,
  Cookie,
  Coffee,
  Croissant,
  Sparkles,
  Home,
} from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Fruits", icon: Apple, color: "from-red-500/20 to-red-500/5", slug: "fruits", },
  { name: "Vegetables", icon: Carrot, color: "from-orange-500/20 to-orange-500/5", slug: "vegetables", },
  { name: "Dairy", icon: Milk, color: "from-blue-500/20 to-blue-500/5", slug: "dairy", },
  { name: "Snacks", icon: Cookie, color: "from-yellow-500/20 to-yellow-500/5", slug: "snacks", },
  { name: "Beverages", icon: Coffee, color: "from-amber-500/20 to-amber-500/5", slug: "beverages", },
  { name: "Bakery", icon: Croissant, color: "from-pink-500/20 to-pink-500/5", slug: "bakery", },
  { name: "Personal Care", icon: Sparkles, color: "from-purple-500/20 to-purple-500/5", slug: "personal-care", },
  { name: "Household", icon: Home, color: "from-green-500/20 to-green-500/5", slug: "household", },
];

const ShopByCategory = () => {
  return (
    <section id="categories" className="bg-[#0A0A0A] py-16 px-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-green-400 text-sm font-semibold tracking-wide uppercase mb-2">
              Categories
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Shop by category
            </h2>

            <p className="mt-3 text-zinc-400 max-w-xl">
              Explore groceries, snacks, beverages and everyday essentials
              carefully organized for a faster shopping experience.
            </p>
          </div>

        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((cat) => {
  const Icon = cat.icon;

  return (
    <Link
      key={cat.slug}
      to={`/category/${cat.slug}`}
    >
      <div className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#111111] p-5 text-left hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/20 w-full">

        {/* Gradient glow */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        />

        <div className="relative z-10">
          <div className="h-14 w-14 rounded-2xl border border-zinc-700 bg-zinc-900 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
            <Icon size={26} />
          </div>

          <div className="mt-5 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white text-lg">
                {cat.name}
              </h3>

              <p className="text-sm text-zinc-400 mt-1">
                6 products
              </p>
            </div>

            <span className="text-zinc-500 group-hover:text-white transition-colors text-lg">
              →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
})}
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;