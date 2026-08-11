const Home = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-[#0A0A0A] text-white px-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-2 text-sm text-zinc-300 mb-6">
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
              Delivering in 10 minutes
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Groceries,
              <br />
              snacks & daily
              <br />
              essentials
              <span className="text-green-400"> instantly.</span>
            </h1>

            <p className="mt-6 text-lg text-zinc-400 max-w-xl leading-relaxed">
              From fresh fruits and dairy to chips, beverages and household needs —
              get everything delivered to your doorstep in minutes, not hours.
            </p>

            {/* OFFER CARD */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 max-w-md">
              <div className="h-12 w-12 rounded-xl bg-green-500/15 flex items-center justify-center">
                <span className="text-green-400 font-bold text-lg">30%</span>
              </div>

              <div>
                <p className="font-semibold text-white">Flat 30% OFF</p>
                <p className="text-sm text-zinc-400">
                  On your first order above ₹499
                </p>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#products"
              className="h-12 px-7 py-3 rounded-full bg-green-500 text-black font-bold shadow-lg shadow-green-500/25 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200">
                Shop Now
              </a>

              <a href="#categories" className="h-12 px-7 py-3 rounded-full border border-zinc-700 bg-zinc-900/50 text-white font-semibold hover:border-zinc-500 transition-all duration-200">
                Explore Categories
              </a>
            </div>

            {/* STATS */}
            <div className="mt-12 flex items-center gap-8 text-sm text-zinc-400">
              <div>
                <p className="text-2xl font-bold text-white">10m</p>
                <p>Avg delivery</p>
              </div>

              <div className="h-10 w-px bg-zinc-800"></div>

              <div>
                <p className="text-2xl font-bold text-white">100+</p>
                <p>Products</p>
              </div>

              <div className="h-10 w-px bg-zinc-800"></div>

              <div>
                <p className="text-2xl font-bold text-white">4.9★</p>
                <p>User rating</p>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL */}
<div className="relative hidden lg:flex items-start justify-center pt-2 mb-50">

  {/* Soft green glow behind image */}
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    <div className="w-[520px] h-[520px] rounded-full bg-green-500/15 blur-3xl"></div>
  </div>

  {/* Floating glass card */}
  <div className="relative z-10 w-full max-w-[640px] overflow-hidden rounded-[36px] border border-zinc-800/70 bg-zinc-900/30 p-3 backdrop-blur-md shadow-[0_25px_80px_rgba(0,0,0,0.55)]">

    <img
      src="/Home-image.png"
      alt="Groceries, snacks and household essentials"
      loading="eager"
      decoding="async"
      fetchPriority="high"
      width="1200"
      height="900"
      className="w-full h-auto object-cover scale-[1.03] transition-transform duration-700 hover:scale-[1.08] drop-shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
    />

    {/* Bottom overlay info */}
    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-zinc-700/60 bg-black/45 backdrop-blur-lg px-4 py-3">
      <div>
        <p className="text-xs text-zinc-400 uppercase tracking-wide">
          Instant delivery
        </p>
        <p className="text-sm font-semibold text-white">
          100+ fresh products available
        </p>
      </div>

      <div className="flex items-center gap-2 text-green-400 font-semibold text-sm">
        <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
        10 min
      </div>
    </div>
  </div>
</div>
        </div>
      </div>
    </section>
  );
};

export default Home;