const App = () => {
  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-150px] left-[-100px] w-[400px] h-[400px] bg-purple-600/20 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-[-150px] right-[-100px] w-[400px] h-[400px] bg-cyan-500/10 blur-[130px] rounded-full"></div>
      </div>

      {/* Navbar */}
      <nav className="relative max-w-7xl mx-auto px-6 md:px-10 py-7 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 13a5 5 0 007.07 0l2-2a5 5 0 00-7.07-7.07l-1.15 1.15M14 11a5 5 0 01-7.07 0l-2-2a5 5 0 017.07-7.07l1.15 1.15"
              />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">
            Hop<span className="text-purple-400">Link</span>
          </span>
        </a>

        <span className="border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold px-4 py-2 rounded-full tracking-wide">
          COMING SOON
        </span>
      </nav>

      {/* Hero */}
      <main className="relative max-w-7xl mx-auto px-6 md:px-10 pt-14 md:pt-24 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.03] px-4 py-2 rounded-full text-sm text-gray-400 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            Something smarter is on the way
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
            Short links.
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Endless possibilities.
            </span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mt-7 leading-relaxed">
            Your links, your rules. Create short URLs and change where they lead
            whenever you want. No need to create a new link every time.
          </p>

          <div className="mt-10 flex justify-center">
            <div className="flex items-center gap-3 border border-white/10 bg-white/[0.03] rounded-2xl p-3 pl-5 w-full max-w-md">
              <svg
                className="w-5 h-5 text-purple-400 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 13a5 5 0 007.07 0l2-2a5 5 0 00-7.07-7.07l-1.15 1.15M14 11a5 5 0 01-7.07 0l-2-2a5 5 0 017.07-7.07l1.15 1.15"
                />
              </svg>
              <span className="text-gray-300 text-sm sm:text-base">
                hoplink.vercel.app/
                <span className="text-purple-400">your-link</span>
              </span>
            </div>
          </div>

          <p className="text-gray-500 text-sm mt-4">
            Your next favorite link tool is almost here.
          </p>
        </div>

        {/* Preview Card */}
        <div className="max-w-3xl mx-auto mt-20 md:mt-24">
          <div className="relative rounded-3xl border border-white/10 bg-[#111722]/80 backdrop-blur-xl p-5 sm:p-8 shadow-2xl shadow-purple-900/10">
            {/* Card Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
              </div>
              <span className="text-xs text-gray-500 tracking-wider uppercase">
                Link preview
              </span>
            </div>

            {/* Link 1 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/5 bg-white/[0.02] rounded-2xl p-4 sm:p-5 mb-4">
              <div className="min-w-0">
                <p className="text-purple-400 font-medium text-sm sm:text-base break-all">
                  hoplink.vercel.app/portfolio
                </p>
                <p className="text-gray-500 text-xs sm:text-sm mt-2 truncate">
                  yourwebsite.com/portfolio
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-3 py-1.5 rounded-lg text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                  Active
                </span>
                <span className="text-gray-500 text-sm">↗</span>
              </div>
            </div>

            {/* Link 2 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/5 bg-white/[0.02] rounded-2xl p-4 sm:p-5">
              <div className="min-w-0">
                <p className="text-purple-400 font-medium text-sm sm:text-base break-all">
                  hoplink.vercel.app/project
                </p>
                <p className="text-gray-500 text-xs sm:text-sm mt-2 truncate">
                  github.com/your-project
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-3 py-1.5 rounded-lg text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                  Active
                </span>
                <span className="text-gray-500 text-sm">↗</span>
              </div>
            </div>

            {/* Fake edit status */}
            <div className="mt-6 flex items-center gap-3 text-sm text-gray-400">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                ✦
              </div>
              <span>Change the destination. Keep the same short link.</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <section className="max-w-5xl mx-auto mt-24 md:mt-32">
          <div className="text-center mb-12">
            <p className="text-purple-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Built differently
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold">
              More than just shortening links
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Feature 1 */}
            <div className="border border-white/10 bg-white/[0.02] rounded-2xl p-6 hover:border-purple-500/30 transition duration-300">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-5">
                <svg
                  className="w-6 h-6 text-purple-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 13a5 5 0 007.07 0l2-2a5 5 0 00-7.07-7.07l-1.15 1.15M14 11a5 5 0 01-7.07 0l-2-2a5 5 0 017.07-7.07l1.15 1.15"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Short & Simple</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Turn long, messy URLs into clean, shareable links.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="border border-white/10 bg-white/[0.02] rounded-2xl p-6 hover:border-purple-500/30 transition duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-5">
                <svg
                  className="w-6 h-6 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M11 5H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-5M18 3h3v3m-9 6l9-9"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Editable Destinations
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Update the destination whenever you need without changing your
                short URL.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="border border-white/10 bg-white/[0.02] rounded-2xl p-6 hover:border-purple-500/30 transition duration-300 sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center mb-5">
                <svg
                  className="w-6 h-6 text-pink-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Always Flexible</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your link stays the same while its destination evolves.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center mt-24 md:mt-32">
          <div className="inline-block p-[1px] rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500">
            <div className="bg-[#080B12] rounded-2xl px-8 py-6 sm:px-12 sm:py-8">
              <h2 className="text-2xl sm:text-3xl font-bold">
                We're getting things ready.
              </h2>
              <p className="text-gray-400 mt-3 text-sm sm:text-base">
                HopLink will be here before you know it.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-white/5 mt-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} HopLink. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs tracking-wide">
            Made for links that matter.
          </p>
        </div>
      </footer>
    </>
  )
}

export default App