import { useParams } from "react-router-dom";
import products from "../Data/Products";
import ProductCard from "../Components/ProductCard";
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

const CategoryPage = () => {

    const categoryMeta = {
  fruits: {
    title: "Fresh Fruits",
    subtitle: "Handpicked seasonal fruits delivered fresh every day.",
    icon: Apple,
  },
  vegetables: {
    title: "Farm Vegetables",
    subtitle: "Freshly sourced greens and vegetables for healthy meals.",
    icon: Carrot,
  },
  dairy: {
    title: "Daily Dairy",
    subtitle: "Milk, curd, paneer and other essentials delivered chilled.",
    icon: Milk,
  },
  snacks: {
    title: "Snack Corner",
    subtitle: "Crispy, crunchy and ready-to-eat favorites for every craving.",
    icon: Cookie,
  },
  beverages: {
    title: "Cool Beverages",
    subtitle: "Juices, coffee, tea and refreshing drinks for any moment.",
    icon: Coffee,
  },
  bakery: {
    title: "Fresh Bakery",
    subtitle: "Warm breads, pastries and baked treats made to delight.",
    icon: Croissant,
  },
  "personal-care": {
    title: "Personal Care",
    subtitle: "Everyday grooming and self-care essentials in one place.",
    icon: Sparkles,
  },
  household: {
    title: "Household Essentials",
    subtitle: "Cleaning and home-care products to keep your home fresh.",
    icon: Home,
  },
};

const { categoryName } = useParams();

const meta=categoryMeta[categoryName];

  

  const filteredProducts = products.filter((product) => {
    return product.category === categoryName;
  });

  

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-6 lg:px-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">

        <div className="mb-8">
  <div className="flex items-center gap-3 mb-3">
    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-semibold uppercase tracking-wide">
      {filteredProducts.length} Products
    </span>

    <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-medium">
      Fresh Picks
    </span>
  </div>

  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-2">
    {<meta.icon size={30}/>}
    {meta?.title || "Category"}
  </h1>

  <p className="text-zinc-400 mt-3 max-w-2xl leading-relaxed">
    {meta?.subtitle || "Explore products from this category."}
  </p>
</div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default CategoryPage;