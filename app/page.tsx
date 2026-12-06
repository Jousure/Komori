const featuredComics = [
  {
    title: "Midnight Reverie",
    genre: "Drama · Romance",
    status: "COMPLETED",
    color: "from-violet-950 to-slate-950",
    symbol: "☾",
  },
  {
    title: "The Last Symphony",
    genre: "Fantasy · Mystery",
    status: "ONGOING",
    color: "from-rose-950 to-purple-950",
    symbol: "♫",
  },
  {
    title: "Paper Kingdom",
    genre: "Adventure · Drama",
    status: "ONGOING",
    color: "from-amber-950 to-stone-950",
    symbol: "♛",
  },
  {
    title: "Blue Hour",
    genre: "Romance · Slice of Life",
    status: "COMPLETED",
    color: "from-blue-950 to-indigo-950",
    symbol: "✦",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101015] text-[#f2eff5]">

      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <a href="#" className="text-2xl font-bold tracking-[0.18em]">
          KOMORI<span className="text-violet-400">.</span>
        </a>

        <div className="hidden items-center gap-9 text-sm text-gray-400 md:flex">
          <a href="#" className="text-white">Discover</a>
          <a href="#" className="hover:text-white">Comics</a>
          <a href="#" className="hover:text-white">Genres</a>
          <a href="#" className="hover:text-white">Updates</a>
        </div>

        <button className="rounded-full border border-white/20 px-5 py-2 text-sm hover:bg-white hover:text-black">
          Sign in
        </button>
      </nav>

      {/* Hero section */}
      <section className="px-6 py-24 md:px-16 md:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 text-xs font-semibold tracking-[0.35em] text-violet-300">
            A WORLD OF ILLUSTRATED STORIES
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Find your next
            <br />
            <span className="text-violet-300">obsession.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-gray-400">
            Discover captivating manga, manhwa and stories
            waiting to take you somewhere else.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-full bg-violet-300 px-7 py-3 font-semibold text-[#17131e] transition hover:bg-violet-200">
              Explore stories ↗
            </button>

            <button className="rounded-full border border-white/20 px-7 py-3 text-sm transition hover:bg-white/10">
              Browse genres
            </button>
          </div>
        </div>
      </section>

      {/* Featured comics */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-12">
        <div className="mb-9 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs tracking-[0.25em] text-violet-300">
              HANDPICKED FOR YOU
            </p>
            <h2 className="text-3xl font-semibold">Featured stories</h2>
          </div>

          <a href="#" className="text-sm text-gray-400 hover:text-white">
            View all ↗
          </a>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {featuredComics.map((comic) => (
            <article key={comic.title} className="group cursor-pointer">
              <div
                className={`relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${comic.color} transition duration-300 group-hover:-translate-y-2`}
              >
                <span className="text-7xl text-white/70 transition duration-300 group-hover:scale-110">
                  {comic.symbol}
                </span>

                <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[9px] tracking-widest text-white">
                  {comic.status}
                </span>
              </div>

              <h3 className="mt-4 font-medium group-hover:text-violet-300">
                {comic.title}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {comic.genre}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10 text-center">
        <p className="text-xl font-bold tracking-[0.2em]">
          KOMORI<span className="text-violet-400">.</span>
        </p>

        <p className="mt-3 text-xs text-gray-500">
          Every story leaves a mark.
        </p>

        <p className="mt-6 text-xs text-gray-600">
          © 2026 KOMORI. Built for story lovers.
        </p>
      </footer>

    </main>
  );
}
