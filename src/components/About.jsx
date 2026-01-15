import React from 'react'

const About = () => {
  const features = [
    {
      icon: '🤖',
      title: 'ChatGPT & Claude w praktyce',
      description: 'Wykorzystaj AI do automatyzacji zadań, tworzenia treści i analizy danych'
    },
    {
      icon: '📊',
      title: 'AI w marketingu i sprzedaży',
      description: 'Generowanie kampanii, personalizacja komunikacji, analiza zachowań klientów'
    },
    {
      icon: '⚡',
      title: 'Automatyzacja procesów',
      description: 'Zaoszczędź czas dzięki automatyzacji powtarzalnych zadań biznesowych'
    },
    {
      icon: '🎨',
      title: 'AI w tworzeniu contentu',
      description: 'Grafiki, wideo, teksty - stwórz profesjonalne materiały w minuty'
    },
    {
      icon: '📈',
      title: 'Analiza danych i predykcje',
      description: 'Podejmuj lepsze decyzje dzięki AI-powered analytics'
    },
    {
      icon: '🛠️',
      title: 'Narzędzia no-code AI',
      description: 'Poznaj najlepsze narzędzia AI bez kodowania'
    }
  ]

  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Czego się nauczysz?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Praktyczne szkolenie, które przygotuje Cię do wykorzystania AI w Twoim biznesie.
            Bez zbędnej teorii - same konkretne narzędzia i rozwiązania.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <div className="text-4xl">💡</div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Dlaczego teraz?
              </h3>
              <p className="text-gray-300 text-lg">
                AI zmienia sposób prowadzenia biznesu <strong className="text-blue-400">właśnie teraz</strong>.
                Firmy, które nie wdrożą AI w najbliższych miesiącach, stracą przewagę konkurencyjną.
                To nie jest przyszłość - to dzisiejsza rzeczywistość.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
