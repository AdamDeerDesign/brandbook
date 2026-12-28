# Brandbook online – Deer Design

Statyczna strona (HTML, CSS, JS), bez instalacji i budowania. Adres po publikacji: `https://adamdeerdesign.github.io/brandbook/`

## Jak wysłać zmiany
Kliknij dwa razy **Wyślij na GitHub.command** w tym folderze. Strona zaktualizuje się po 1–2 minutach.

## Jak dodać plik do pobrania
1. Skopiuj plik do folderu `pliki`. Nazwa bez polskich znaków i spacji, np. `broszura-2027.pdf`, do 100 MB.
2. Otwórz `js/pliki.js` w edytorze tekstu i przy właściwej pozycji wpisz ścieżkę: `plik:"pliki/broszura-2027.pdf"`. Może to być też link do Figmy: `plik:"https://www.figma.com/..."`.
3. Zapisz i uruchom **Wyślij na GitHub.command**. Zamiast „Poproś o plik” pojawi się „Pobierz”.

## Co gdzie jest
- `*.html` – strony
- `css/brandbook.css` – wygląd
- `js/pliki.js` – lista plików, `js/ikony.js` – ikony
- `img` – zdjęcia i podglądy, `pliki` – paczki do pobrania

Każda strona ma znacznik `noindex`, więc wyszukiwarki, które go respektują, jej nie pokażą. Repozytorium i strona są publiczne: każdy, kto ma link, może je otworzyć.
