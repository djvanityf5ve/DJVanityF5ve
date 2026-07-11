export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-7xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-[0.3em]">
            DJ VANITY F5VE
          </h1>

          <p className="mt-4 text-xl text-gray-400">
            Exclusive Mashups • Dance Edits • Club Edits
          </p>
        </div>

        {/* Hero */}
        <div className="mt-12 relative rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">

          <img
            src="/vanity-cover.png"
            alt="DJ Vanity Five"
            className="w-full h-[650px] object-cover"
          />

          <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-10">

            <h2 className="text-5xl font-bold">
              FUTURE SOUNDS
            </h2>

            <p className="mt-3 text-xl text-gray-300 max-w-xl">
              Experience exclusive mashups, club edits and AI-inspired mixes
              from DJ Vanity F5ve.
            </p>

            <button className="mt-6 w-fit px-8 py-3 rounded-full bg-white text-black font-bold hover:scale-105 transition">
              ▶ ENTER THE SOUND
            </button>

          </div>

        </div>

        {/* Featured Releases */}

        <section className="mt-16">

          <h2 className="text-4xl font-bold mb-8">
            FEATURED RELEASES
          </h2>

          <div className="grid gap-8 md:grid-cols-3">

            <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">

              <img
                src="/kentheman4.png"
                alt="Ken The Man Mashup"
                className="w-full h-80 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  Ken The Man Mashup
                </h3>

                <button className="mt-5 px-6 py-2 rounded-full bg-white text-black font-bold">
                  ▶ PLAY
                </button>

              </div>

            </div>

            <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">

              <img
                src="/djv52.png"
                alt="DJ Vanity Five"
                className="w-full h-80 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  DJ Vanity Five Exclusive
                </h3>

                <button className="mt-5 px-6 py-2 rounded-full bg-white text-black font-bold">
                  ▶ PLAY
                </button>

              </div>

            </div>

            <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">

              <img
                src="/djv53.png"
                alt="New Release"
                className="w-full h-80 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  New Mashup Release
                </h3>

                <button className="mt-5 px-6 py-2 rounded-full bg-white text-black font-bold">
                  ▶ PLAY
                </button>

              </div>

            </div>

          </div>

        </section>

      </section>
    </main>
  );
}