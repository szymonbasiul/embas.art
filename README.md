# mbasiul.art

Strona Marka Basiula — artysty grafika. Next.js (statyczny eksport), Tailwind, Framer Motion.

```bash
npm run dev      # serwer deweloperski
npm run build    # statyczna strona w folderze out/
npm run images   # generuje zoptymalizowane grafiki
```

## Dodawanie prac

1. Wrzuć oryginał (pełna rozdzielczość) do `assets/source/<teka>/` — `male`, `duze`, `exlibris` lub `wielkoformatowe`.
2. Uruchom `npm run images`: powstaną wersje `public/prace/<teka>/<nazwa>-900.webp` i `-2000.webp` oraz wymiary w `src/data/dimensions.json`.
3. Dopisz pracę (tytuł, technika, rok) w `src/data/works.ts`.

Oryginały z `assets/source` nie trafiają na serwer.

## Struktura

- `src/data/works.ts` — teki, prace, nagrody (jedno źródło danych)
- `src/components/` — sekcje strony głównej
- `src/components/gallery/` — suszarnia (sznur z odbitkami), teka (siatka) i podgląd z widokiem matrycy
- `src/app/galeria/[slug]` — strony tek: `/galeria/male`, `/duze`, `/exlibris`, `/wielkoformatowe`
