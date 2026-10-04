# Przewodnik

## Struktura projektu

```text
alfadocs/
├── docs/                 # Treść dokumentacji (Markdown)
│   ├── index.pl.md
│   ├── index.en.md
│   ├── guide.pl.md
│   ├── guide.en.md
│   └── assets/images/    # Logo i favicon
├── mkdocs.yml            # Konfiguracja MkDocs + Material
├── requirements.txt
└── .github/workflows/    # Deploy na GitHub Pages
```

## Edycja treści

Dodawaj nowe strony w `docs/` z sufiksem języka (`.pl.md` / `.en.md`) i dopisz je do sekcji `nav` w `mkdocs.yml`.

### Przykład admonition

!!! tip "Wskazówka"
    Material obsługuje admonitions, zakładki, fragmenty kodu i wiele więcej.

!!! warning "Uwaga"
    Po zmianie `site_name` lub struktury `nav` zrób commit i push — deploy odpali się sam.
