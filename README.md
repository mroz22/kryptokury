# Kryptokury

Jednostránkový web [www.kryptokury.cz](https://www.kryptokury.cz): rámeček s textem, obrázek citadely a video. Postavený na Next.js (App Router) a Tailwind CSS 3.

## Sestavení

Potřeba je Node.js 24 (`engines.node`) a přístup k síti, protože písmo Inter se při sestavení stahuje z Google Fonts (`next/font/google`).

```bash
npm ci && npm run build
```

Výsledek je ve složce `out/`. Náhled bez přepisu adres:

```bash
python3 -m http.server -d out 3000
```

Vývojový server: `npm run dev`. Kontrola kódu: `npm run lint` (ESLint s `eslint.config.mjs`).

## Statický export

Web se sestavuje jako statický export (`output: "export"` v `next.config.mjs`) a nepotřebuje server:

- žádný middleware ani serverový kód,
- žádná optimalizace obrázků na serveru (`images.unoptimized`), `/citadel.jpg` se servíruje tak, jak je v `public/`,
- `trailingSlash: true`, takže případné další stránky vzniknou jako `stranka/index.html`; hlavní stránka je `out/index.html`, chybová stránka `out/404.html`.

Soubory v `public/` se kopírují do `out/` beze změny. `public/sessions-background-sharedworker.js` je cizí soubor pro zkoušku: jeho adresa ani obsah se nemění.

## Nasazení

Zatím nasazuje Vercel po sloučení do `master`. Nasazení na bunny.net přijde samostatně.
