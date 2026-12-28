# Brandbook online – Deer Design

Statyczna strona (HTML, CSS, JS), bez instalacji i budowania. Adres po publikacji: `https://adamdeerdesign.github.io/brandbook/`

## Jak dodać plik do pobrania
1. Wejdź do folderu `pliki` → **Add file → Upload files** → wgraj plik → **Commit changes**. Nazwa bez polskich znaków i spacji, np. `broszura-2027.pdf`.
2. Otwórz `js/pliki.js` → ikona ołówka.
3. Znajdź pozycję i wpisz ścieżkę: `plik:"pliki/broszura-2027.pdf"`. Może to być też link do Figmy: `plik:"https://www.figma.com/..."`.
4. **Commit changes**. Po chwili na stronie zamiast „Poproś o plik” pojawi się „Pobierz”.

## Co gdzie jest
- `*.html` – strony
- `css/brandbook.css` – wygląd
- `js/pliki.js` – lista plików, `js/ikony.js` – ikony
- `img` – zdjęcia i podglądy, `pliki` – paczki do pobrania

Każda strona ma znacznik `noindex`, więc wyszukiwarki, które go respektują, jej nie pokażą. Repozytorium i strona są publiczne: każdy, kto ma link, może je otworzyć.
