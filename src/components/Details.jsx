import React from 'react'

const Details = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Szczegóły szkolenia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Date */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/30 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="text-4xl">📅</div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Data</h3>
                <p className="text-gray-300 text-lg">
                  <strong className="text-blue-400">[Data do ustalenia]</strong>
                </p>
                <p className="text-gray-400 mt-2">
                  Szkolenie stacjonarne, całodniowe<br />
                  9:00 - 17:00 (z przerwami)
                </p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/30 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="text-4xl">📍</div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Miejsce</h3>
                <p className="text-gray-300 text-lg">
                  <strong className="text-purple-400">Rzeszów</strong>
                </p>
                <p className="text-gray-400 mt-2">
                  Dokładna lokalizacja zostanie<br />
                  przekazana uczestnikom
                </p>
              </div>
            </div>
          </div>

          {/* Group size */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-pink-500/10 to-pink-600/10 border border-pink-500/30 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="text-4xl">👥</div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Liczba miejsc</h3>
                <p className="text-gray-300 text-lg">
                  <strong className="text-pink-400">Ograniczona liczba uczestników</strong>
                </p>
                <p className="text-gray-400 mt-2">
                  Małe grupy zapewniają<br />
                  indywidualne podejście
                </p>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/30 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="text-4xl">💰</div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Cena</h3>
                <p className="text-gray-300 text-lg">
                  <strong className="text-cyan-400">[Do ustalenia]</strong>
                </p>
                <p className="text-gray-400 mt-2">
                  Specjalna cena dla osób<br />
                  z listy oczekujących 🎁
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What's included */}
        <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Co otrzymujesz?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">✅</span>
              <div>
                <p className="text-lg text-gray-300">
                  <strong className="text-white">Całodniowe szkolenie</strong> z przerwami na networking
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">✅</span>
              <div>
                <p className="text-lg text-gray-300">
                  <strong className="text-white">Materiały szkoleniowe</strong> w formie cyfrowej
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">✅</span>
              <div>
                <p className="text-lg text-gray-300">
                  <strong className="text-white">Dostęp do narzędzi AI</strong> prezentowanych na szkoleniu
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">✅</span>
              <div>
                <p className="text-lg text-gray-300">
                  <strong className="text-white">Certyfikat ukończenia</strong> szkolenia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">✅</span>
              <div>
                <p className="text-lg text-gray-300">
                  <strong className="text-white">Catering</strong> - kawa, przekąski, lunch
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">✅</span>
              <div>
                <p className="text-lg text-gray-300">
                  <strong className="text-white">Wsparcie po szkoleniu</strong> - grupa na Discord/Slack
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Details
