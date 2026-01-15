# 📊 Konfiguracja Google Sheets - Instrukcja

Ten dokument pokazuje jak połączyć formularz z Google Sheets, żeby zapisy automatycznie trafiały do arkusza.

## Krok 1: Stwórz Google Sheet

1. Wejdź na https://sheets.google.com
2. Kliknij **+ Pusty** żeby stworzyć nowy arkusz
3. Nazwij go np. "Waiting List - Szkolenie AI"
4. W pierwszym wierszu stwórz nagłówki kolumn:
   - A1: `Timestamp`
   - B1: `Imię i Nazwisko`
   - C1: `Email`
   - D1: `Telefon`
   - E1: `Firma/Branża`
   - F1: `Dodatkowe informacje`

## Krok 2: Stwórz Google Apps Script

1. W arkuszu Google Sheets kliknij **Rozszerzenia** → **Apps Script**
2. Usuń domyślny kod
3. Wklej poniższy kod:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    // Dodaj nowy wiersz z danymi
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.email,
      data.phone,
      data.company,
      data.message
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Kliknij **Zapisz projekt** (ikona dyskietki)
5. Nazwij projekt np. "Waiting List Handler"

## Krok 3: Wdróż skrypt jako Web App

1. Kliknij **Wdróż** → **Nowe wdrożenie**
2. Kliknij ikonę koła zębatego obok "Wybierz typ"
3. Wybierz **Aplikacja internetowa**
4. Ustaw:
   - **Opis**: "Waiting List API"
   - **Wykonuj jako**: Ja (Twój email)
   - **Kto ma dostęp**: Wszyscy
5. Kliknij **Wdróż**
6. **Autoryzuj dostęp** (Google poprosi o zgodę na dostęp do arkusza)
7. **SKOPIUJ URL aplikacji internetowej** - będzie wyglądał mniej więcej tak:
   ```
   https://script.google.com/macros/s/AKfycby.../exec
   ```

## Krok 4: Dodaj URL do kodu strony

1. Otwórz plik `src/components/WaitingListForm.jsx`
2. Znajdź linię:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE'
   ```
3. Zamień `'YOUR_GOOGLE_SCRIPT_URL_HERE'` na skopiowany URL, np:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec'
   ```
4. Zapisz plik

## Krok 5: Testuj!

1. Otwórz stronę w przeglądarce (http://localhost:5173)
2. Wypełnij formularz i kliknij "Zapisz mnie na listę!"
3. Sprawdź arkusz Google Sheets - powinieneś zobaczyć nowy wiersz z danymi

## 🎯 Gotowe!

Od teraz wszystkie zapisy z formularza będą automatycznie trafiać do Twojego arkusza Google Sheets!

---

## 💡 Dodatkowe wskazówki

### Powiadomienia email
Możesz dodać automatyczne powiadomienia email gdy ktoś się zapisze:

1. W Apps Script dodaj ten kod na końcu funkcji `doPost`, przed `return`:

```javascript
// Wyślij email powiadomienie
MailApp.sendEmail({
  to: 'twoj-email@gmail.com',
  subject: 'Nowy zapis na listę oczekujących! 🎉',
  body: `
    Nowa osoba zapisała się na listę oczekujących:

    Imię i Nazwisko: ${data.name}
    Email: ${data.email}
    Telefon: ${data.phone}
    Firma: ${data.company}
    Wiadomość: ${data.message}
  `
});
```

2. Wdróż ponownie skrypt

### Automatyczne odpowiedzi
Możesz wysyłać automatyczne email do osoby która się zapisała:

```javascript
// Wyślij potwierdzenie do zapisanej osoby
MailApp.sendEmail({
  to: data.email,
  subject: 'Dziękujemy za zapis! ✅',
  body: `
    Cześć ${data.name}!

    Dziękujemy za zapis na listę oczekujących na szkolenie "AI dla Przedsiębiorców"!

    Wkrótce poinformujemy Cię o dostępnych terminach szkolenia.

    Do zobaczenia!
    Zespół AI dla Przedsiębiorców
  `
});
```

---

## ❓ Problemy?

- **Formularz nie wysyła danych**: Sprawdź czy URL w `WaitingListForm.jsx` jest poprawny
- **Błąd autoryzacji**: Upewnij się że zaakceptowałeś wszystkie zgody podczas wdrażania
- **Dane nie trafiają do arkusza**: Sprawdź czy nagłówki w arkuszu są dokładnie takie jak w instrukcji
