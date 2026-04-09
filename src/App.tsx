function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 dark:from-neutral-900 dark:to-neutral-800 text-neutral-800 dark:text-neutral-200 selection:bg-green-300 selection:text-green-900 font-sans">
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-green-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/30">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-green-900 dark:text-green-400">Permacultuur</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">Features</a>
          <a href="#community" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">Community</a>
          <a href="#about" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">Oogstkalender</a>
        </div>
        <button className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold rounded-full shadow-lg shadow-green-500/30 transition-all hover:scale-105 active:scale-95 duration-200">
          Doe Mee
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-6">
          Natuurlijk <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-400">groeien</span>, <br />
          samen bloeien.
        </h1>
        <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Welkom bij h&#233;t platform voor permacultuur en ecologisch tuinieren in de Benelux. Leer, deel en ontwerp samen met de natuur jouw droomtuin.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-bold text-lg shadow-xl shadow-green-500/20 transition-all hover:-translate-y-1">
            Start je ontdekking
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white rounded-full font-bold text-lg shadow-xl shadow-neutral-200/50 dark:shadow-none transition-all hover:-translate-y-1">
            Bekijk projecten
          </button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {[
            {
              title: "Kennisbank",
              description: "Duik in onze uitgebreide collectie artikelen, filmpjes en plantenprofielen."
            },
            {
              title: "Tuin Ontwerp",
              description: "Gebruik onze interactieve tools om gildes na te maken en ecosystemen te balanceren."
            },
            {
              title: "Community",
              description: "Vind gelijkgestemden, ruil zaden of help met plukdagen bij jou in de buurt."
            }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/60 dark:bg-neutral-800/60 backdrop-blur-md border border-white/40 dark:border-neutral-700/50 shadow-xl shadow-green-900/5 hover:scale-[1.02] transition-transform duration-300">
              <div className="h-12 w-12 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6">
                <span className="text-green-600 dark:text-green-400 font-bold text-xl">{i + 1}</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-100 mb-3">{feature.title}</h3>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;