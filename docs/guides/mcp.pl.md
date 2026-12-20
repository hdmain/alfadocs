# Podłączenie AlfaHost MCP do narzędzi AI

AlfaHost ma wbudowany serwer **MCP** (Model Context Protocol). Dzięki niemu asystent AI może zarządzać Twoimi serwerami: czytać i zapisywać pliki, wysyłać komendy do konsoli, restartować serwer czy zmieniać zmienne startowe. Uwierzytelnia się tym samym [kluczem API](api-keys.md), którego używasz w panelu.

## Co potrzebujesz

- **Adres serwera MCP:** `https://cp.alfahost.eu/api/mcp` (alias: `https://cp.alfahost.eu/mcp`)
- **Klucz API** (zaczyna się od `ahk_`). Utworzysz go w **Ustawienia → API** (zobacz [Klucze API](api-keys.md)). Dostęp przez API musi być włączony.
- Nagłówek: `Authorization: Bearer ahk_...`

Transport to **Streamable HTTP**. Ta sama sekcja w panelu (**Ustawienia → API → MCP dla klientów AI**) pokazuje gotową konfigurację do skopiowania.

## Dostępne narzędzia

| Narzędzie | Co robi |
|---|---|
| `list_servers`, `open_server` | lista serwerów i wybór aktywnego |
| `list_files`, `read_file`, `write_file`, `create_folder` | operacje na plikach |
| `upload_file`, `pull_file` | wgrywanie plików (duże: `pull_file` z adresu URL) |
| `list_startup_vars`, `set_startup_var` | zmienne startowe (np. `TOKEN` bota) |
| `power` | start, stop, restart, kill |
| `send_command`, `read_console` | konsola serwera |
| `web_search` | wyszukiwanie w sieci |

!!! warning "Uważaj na uprawnienia"
    Klucz daje asystentowi takie same możliwości, jak Tobie w panelu serwera. Nie zezwalaj na zakupy (**Zezwól na zakupy**), jeśli nie jest to potrzebne, i nie wklejaj klucza do czatu. Klucz możesz w każdej chwili usunąć w panelu.

## Claude Code

Jedno polecenie w terminalu:

```bash
claude mcp add --transport http alfahost https://cp.alfahost.eu/api/mcp \
  --header "Authorization: Bearer ahk_TWOJ_KLUCZ"
```

Sprawdź: `claude mcp list`, a w sesji komenda `/mcp`. Aby serwer był dostępny w każdym projekcie, dodaj `--scope user`.

## Claude (aplikacja Desktop)

Okno **Connectors** w Claude obsługuje zdalne serwery bez uwierzytelniania lub z OAuth, a AlfaHost używa klucza w nagłówku. Najprościej użyć mostka `mcp-remote` (wymaga Node.js). W pliku konfiguracji (**Settings → Developer → Edit Config**, plik `claude_desktop_config.json`) dodaj:

```json
{
  "mcpServers": {
    "alfahost": {
      "command": "npx",
      "args": [
        "-y", "mcp-remote",
        "https://cp.alfahost.eu/api/mcp",
        "--header", "Authorization:${ALFAHOST_AUTH}"
      ],
      "env": { "ALFAHOST_AUTH": "Bearer ahk_TWOJ_KLUCZ" }
    }
  }
}
```

Zrestartuj aplikację. Narzędzia AlfaHost pojawią się w oknie rozmowy.

## Cursor

Otwórz **Settings → MCP → Add new MCP server** albo edytuj plik `~/.cursor/mcp.json` (dla jednego projektu: `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "alfahost": {
      "url": "https://cp.alfahost.eu/api/mcp",
      "headers": {
        "Authorization": "Bearer ahk_TWOJ_KLUCZ"
      }
    }
  }
}
```

Serwer powinien zaświecić się na zielono. Tę samą konfigurację skopiujesz z panelu przyciskiem **Kopiuj konfigurację**.

## Codex (OpenAI)

W pliku `~/.codex/config.toml`:

```toml
[mcp_servers.alfahost]
url = "https://cp.alfahost.eu/api/mcp"
bearer_token_env_var = "ALFAHOST_API_KEY"
```

Klucz podaj jako zmienną środowiskową, żeby nie trzymać go w pliku:

```powershell
$env:ALFAHOST_API_KEY = "ahk_TWOJ_KLUCZ"
codex
```

Listę serwerów pokazuje `codex mcp list`. Starsze wersje Codex mogą wymagać aktualizacji, bo obsługa zdalnych serwerów MCP z tokenem pojawiła się później.

## ChatGPT

Łączniki (connectors) w ChatGPT działają ze zdalnymi serwerami MCP bez uwierzytelniania lub z logowaniem OAuth. AlfaHost korzysta z klucza w nagłówku `Authorization`, więc **nie podłączysz go bezpośrednio** w ustawieniach ChatGPT. Do pracy z serwerami przez narzędzie OpenAI użyj **Codex** (opis wyżej).

!!! note
    Narzędzia AI szybko się zmieniają. Jeśli Twoja wersja ChatGPT pozwala na własny nagłówek autoryzacji, użyj adresu `https://cp.alfahost.eu/api/mcp` i nagłówka `Authorization: Bearer ahk_...`.

## Test połączenia

Napisz do asystenta:

> Wypisz moje serwery AlfaHost i pokaż ostatnie 20 linii konsoli pierwszego z nich.

Jeśli zobaczysz listę serwerów, połączenie działa.

## Rozwiązywanie problemów

| Objaw | Przyczyna |
|---|---|
| `401 unauthorized` | zły lub usunięty klucz, brak słowa `Bearer` w nagłówku |
| `403 customer API is disabled` | włącz dostęp przez API w **Ustawienia → API** |
| `429 too many requests` | za dużo zapytań albo zbyt wiele błędnych prób, odczekaj chwilę |
| brak narzędzi w kliencie | zrestartuj klienta po zmianie konfiguracji |
