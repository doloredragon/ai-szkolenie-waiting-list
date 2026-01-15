import React from 'react'

const Instructor = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Kto prowadzi szkolenie?
          </h2>
        </div>

        <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            {/* Placeholder for instructor photo */}
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-6xl flex-shrink-0">
              👨‍💼
            </div>

            <div className="flex-1">
              <h3 className="text-3xl font-bold text-white mb-4">
                [Twoje Imię i Nazwisko]
              </h3>

              <div className="space-y-4 text-gray-300">
                <p className="text-lg">
                  <strong className="text-blue-400">Ekspert AI w biznesie</strong> z wieloletnim doświadczeniem
                  w implementacji rozwiązań sztucznej inteligencji w firmach.
                </p>

                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <p>Pomagam firmom wdrażać AI od [X] lat</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <p>Przeprowadziłem [X] szkoleń dla przedsiębiorców</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <p>Współpracowałem z firmami z branży [X, Y, Z]</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <p>Certyfikowany ekspert w zakresie [certyfikaty]</p>
                  </div>
                </div>

                <p className="text-lg italic border-l-4 border-purple-500 pl-4 py-2 bg-purple-500/10 rounded">
                  "Moją misją jest pokazanie przedsiębiorcom, że AI to nie magia,
                  ale konkretne narzędzia, które można wdrożyć już dziś i zobaczyć
                  realne rezultaty w ciągu tygodni."
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            💬 To miejsce możesz edytować - dodaj swoje zdjęcie, osiągnięcia i doświadczenie
          </p>
        </div>
      </div>
    </section>
  )
}

export default Instructor
