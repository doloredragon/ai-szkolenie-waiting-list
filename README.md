# 🚀 AI dla Przedsiębiorców - Landing Page

Nowoczesna strona landing page do zapisów na szkolenie stacjonarne AI w Rzeszowie.

## 🎯 Funkcje

- ✨ Nowoczesny design z gradientami i animacjami
- 📱 W pełni responsywna (działa na telefonie, tablecie, desktopie)
- 📝 Formularz zapisu na listę oczekujących
- 📊 Integracja z Google Sheets (automatyczne zapisywanie danych)
- ⚡ Szybka i wydajna (React + Vite + Tailwind CSS)
- 🎨 Gotowe sekcje: Hero, O szkoleniu, Prowadzący, Szczegóły, FAQ
- 🔒 Bezpieczna obsługa formularzy

## 🛠️ Technologie

- **React** - biblioteka UI
- **Vite** - bundler i dev server
- **Tailwind CSS** - stylowanie
- **Google Apps Script** - backend dla formularza

## 🚀 Jak uruchomić?

### 1. Instalacja zależności

```bash
npm install
```

### 2. Uruchom serwer deweloperski

```bash
npm run dev
```

Strona będzie dostępna pod adresem: http://localhost:5173

### 3. Skonfiguruj Google Sheets

Aby formularz zapisywał dane do Google Sheets, zobacz szczegółową instrukcję w pliku:
**[GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md)**

## 📝 Co musisz dostosować?

### 1. Dane prowadzącego (src/components/Instructor.jsx)
- Dodaj swoje imię i nazwisko
- Dodaj swoje zdjęcie (zamień emoji 👨‍💼 na `<img>`)
- Wypełnij informacje o doświadczeniu
- Dodaj swoje osiągnięcia

### 2. Szczegóły szkolenia (src/components/Details.jsx)
- Ustaw datę szkolenia
- Uzupełnij dokładną lokalizację
- Dodaj cenę
- Dostosuj informacje o tym co jest w cenie

### 3. Dane kontaktowe (src/components/Footer.jsx)
- Zmień email
- Zmień telefon
- Dodaj linki do swoich social mediów

### 4. URL Google Sheets (src/components/WaitingListForm.jsx)
- Skonfiguruj Google Apps Script
- Wklej URL swojego skryptu

## 🎨 Personalizacja kolorów

Kolory możesz zmienić w pliku `tailwind.config.js`. Domyślne kolory to:
- Niebieski (blue)
- Fioletowy (purple)
- Różowy (pink)
- Cyjan (cyan)

## 📦 Budowanie wersji produkcyjnej

```bash
npm run build
```

Zbudowana strona znajdzie się w folderze `dist/`

## 🌐 Publikacja

### GitHub Pages

1. Zainicjuj git (jeśli jeszcze nie zrobiłeś):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Stwórz repozytorium na GitHubie

3. Dodaj remote i wypchnij kod:
```bash
git remote add origin https://github.com/TWOJA-NAZWA/nazwa-repo.git
git push -u origin main
```

4. Zainstaluj gh-pages:
```bash
npm install -D gh-pages
```

5. Dodaj do `package.json`:
```json
{
  "homepage": "https://TWOJA-NAZWA.github.io/nazwa-repo",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

6. Wdróż:
```bash
npm run deploy
```

Twoja strona będzie dostępna pod adresem: `https://TWOJA-NAZWA.github.io/nazwa-repo`

### Netlify / Vercel (Zalecane)

Łatwiejsza opcja - podłącz repozytorium GitHub do:
- [Netlify](https://netlify.com) lub
- [Vercel](https://vercel.com)

Deployment będzie automatyczny przy każdym push do GitHuba! 🎉

## 📄 Struktura projektu

```
ai-szkolenie-waiting-list/
├── src/
│   ├── components/
│   │   ├── Hero.jsx          # Sekcja główna
│   │   ├── About.jsx         # O szkoleniu
│   │   ├── Instructor.jsx    # O prowadzącym
│   │   ├── Details.jsx       # Szczegóły
│   │   ├── FAQ.jsx           # Pytania i odpowiedzi
│   │   ├── WaitingListForm.jsx  # Formularz zapisu
│   │   └── Footer.jsx        # Stopka
│   ├── App.jsx               # Główny komponent
│   ├── index.css             # Style Tailwind
│   └── main.jsx              # Entry point
├── GOOGLE_SHEETS_SETUP.md    # Instrukcja konfiguracji Google Sheets
└── README.md                 # Ten plik

```

## 💡 Wskazówki

- **Responsywność**: Strona jest responsywna out-of-the-box. Przetestuj ją na różnych urządzeniach.
- **SEO**: Dodaj meta tagi w `index.html` (title, description, og:image)
- **Analytics**: Możesz dodać Google Analytics lub inny tracker
- **Animacje**: Możesz dodać więcej animacji używając Tailwind lub bibliotek jak Framer Motion

## 🆘 Potrzebujesz pomocy?

Jeśli masz pytania lub problemy:
1. Sprawdź [GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md) dla konfiguracji formularza
2. Zobacz dokumentację [Tailwind CSS](https://tailwindcss.com)
3. Zobacz dokumentację [React](https://react.dev)

## 📜 Licencja

MIT - możesz robić ze stroną co chcesz! 🎉

---

**Powodzenia z szkoleniem! 🚀**
