# tsurikami.studio

Strona studia nagrań Tsurikami. Statyczna strona w [Astro](https://astro.build), bez frameworka po stronie klienta: kilka małych skryptów (menu, kalendarz rezerwacji, odtwarzacz, biblioteka, szafa grająca).

## Start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # wynik w dist/
npm run preview
```

Wymaga Node 22.12+ (Astro 7).

## Gdzie co edytować

| Co | Plik |
| --- | --- |
| Utwory w katalogu | `src/data/tracks.json` (pole `src` = link do pliku audio) |
| Albumy w szafie grającej | `src/data/albums.json` (`image` = okładka, `src` = audio) |
| Artyści | `src/data/artists.json` |
| Usługi („Co robimy”) | `src/data/services.json` |
| Założyciele, kontakt, godziny rezerwacji | `src/data/site.json` |
| Linki do platform muzycznych | `src/data/platforms.json` (pole `url`) |
| Kolory, typografia, układ | `src/styles/global.css` (zmienne w `:root`) |
| Zdjęcia, wideo, sylwetki | `public/img/`, `public/media/` |

Wszystko w `[nawiasach]` to placeholdery do podmiany.

## Rezerwacje

Kalendarz w `src/components/Calendar.astro` pokazuje na razie **przykładowe** zajęte terminy (funkcja `taken`). Żeby rezerwacje działały naprawdę, podepnij Cal.com / Google Calendar albo formularz (np. Cloudflare Worker + e-mail) w miejscu oznaczonym `TODO`.

## Wdrożenie na Cloudflare Pages

1. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Wybierz repo `Andre-un/tsurikami.studio`, gałąź `main`.
3. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
4. W *Environment variables* dodaj `NODE_VERSION` = `22`.
5. Po pierwszym buildzie: **Custom domains** → `tsurikami.studio` (i `www.tsurikami.studio`). Jeśli domena jest w Cloudflare, DNS ustawi się sam; jeśli nie, dodaj rekord CNAME wskazany przez Cloudflare.

Każdy push do `main` automatycznie publikuje nową wersję, a każdy pull request dostaje własny podgląd.
