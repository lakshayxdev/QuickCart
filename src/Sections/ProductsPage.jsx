import ProductCard from "../Components/ProductCard";
import products from "../Data/Products";


const ProductSection = () => {
  return (
    <section id="products" className="bg-[#0A0A0A] py-16 px-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-green-400 text-sm font-semibold uppercase tracking-wide mb-2">
              Products
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Popular products
            </h2>

            <p className="mt-3 text-zinc-400 max-w-xl">
              Discover fresh groceries, snacks, dairy and daily essentials
              picked for quick delivery.
            </p>
          </div>
          
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {products.slice(0,25).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;