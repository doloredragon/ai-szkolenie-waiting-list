import React, { useState } from 'react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Czy muszę mieć doświadczenie techniczne?',
      answer: 'Nie! Szkolenie jest zaprojektowane dla przedsiębiorców bez technicznego backgroundu. Wszystko wyjaśniamy prostym językiem i pokazujemy na praktycznych przykładach.'
    },
    {
      question: 'Jakie narzędzia będziemy używać?',
      answer: 'Poznasz najpopularniejsze narzędzia AI: ChatGPT, Claude, Midjourney, Canva AI, oraz wiele innych no-code rozwiązań. Wszystkie są intuicyjne i nie wymagają programowania.'
    },
    {
      question: 'Czy otrzymam materiały po szkoleniu?',
      answer: 'Tak! Każdy uczestnik otrzyma kompletne materiały szkoleniowe w formie cyfrowej, gotowe szablony promptów oraz dostęp do grupy wsparcia.'
    },
    {
      question: 'Czy szkolenie jest online czy stacjonarne?',
      answer: 'To szkolenie stacjonarne w Rzeszowie. Dzięki temu możemy zapewnić praktyczne warsztaty, networking i bezpośredni kontakt z prowadzącym.'
    },
    {
      question: 'Ile trwa szkolenie?',
      answer: 'Szkolenie trwa cały dzień (9:00-17:00) z przerwami na kawę, lunch i networking. To intensywny dzień pełen praktycznej wiedzy!'
    },
    {
      question: 'Co jeśli nie będę mógł przyjść?',
      answer: 'Zapisy na listę oczekujących są niewiążące. Gdy ogłosimy termin, zdecydujesz czy możesz uczestniczyć. Brak żadnych zobowiązań.'
    },
    {
      question: 'Czy szkolenie jest odpowiednie dla mojej branży?',
      answer: 'AI można zastosować w każdej branży - od e-commerce, przez usługi, marketing, consulting, aż po produkcję. Na szkoleniu pokażemy uniwersalne zastosowania dostosowane do różnych biznesów.'
    },
    {
      question: 'Kiedy dokładnie odbędzie się szkolenie?',
      answer: 'Termin ustalimy z uczestnikami listy oczekujących. Pierwszeństwo mają osoby zapisane najwcześniej. Zapiszesz się teraz - powiadomimy Cię o terminach do wyboru!'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Najczęściej zadawane pytania
          </h2>
          <p className="text-xl text-gray-300">
            Masz pytania? Pewnie znajdziesz odpowiedź tutaj!
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden transition-all duration-300 hover:border-purple-500/50"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors duration-200"
              >
                <span className="text-lg font-semibold text-white pr-8">
                  {faq.question}
                </span>
                <span className={`text-2xl text-purple-400 transform transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`}>
                  ↓
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="p-6 pt-0 text-gray-300 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 backdrop-blur-sm text-center">
          <p className="text-gray-300 text-lg">
            Masz inne pytanie? <a href="mailto:kontakt@twojadomena.pl" className="text-blue-400 hover:text-blue-300 underline">Napisz do nas!</a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default FAQ
