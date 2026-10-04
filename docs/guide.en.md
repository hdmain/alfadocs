# Guide

## Project structure

```text
alfadocs/
├── docs/                 # Documentation content (Markdown)
│   ├── index.pl.md
│   ├── index.en.md
│   ├── guide.pl.md
│   ├── guide.en.md
│   └── assets/images/    # Logo and favicon
├── mkdocs.yml            # MkDocs + Material config
├── requirements.txt
└── .github/workflows/    # GitHub Pages deploy
```

## Editing content

Add new pages under `docs/` with a language suffix (`.pl.md` / `.en.md`) and register them in the `nav` section of `mkdocs.yml`.

### Admonition example

!!! tip "Tip"
    Material supports admonitions, tabs, code blocks, and much more.

!!! warning "Note"
    After changing `site_name` or `nav`, commit and push — deploy runs automatically.
