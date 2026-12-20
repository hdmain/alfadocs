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

## Claude (aplikacja Desktop i claude.ai)

Najłatwiej: w aplikacji Claude dodajesz własny łącznik (custom connector). Nie potrzebujesz żadnych plików konfiguracyjnych.

1. Otwórz listę łączników (**Connectors**) i kliknij **Add → Add custom connector**.

    ![Menu Add z opcją Add custom connector](../assets/screens/mcp-claude-1.png)

2. W polu **Server URL** wpisz `https://cp.alfahost.eu/api/mcp` i kliknij **Continue**. Claude pokaże ostrzeżenie, że łącznik nie jest zweryfikowany przez Anthropic. To normalne dla własnych serwerów, a ten działa na Twoim koncie AlfaHost.

    ![Okno z adresem serwera](../assets/screens/mcp-claude-2.png)

3. Claude sam wykryje metodę logowania **API key**. Wpisz dowolną **nazwę** (np. "AlfaHost MCP"), wklej **klucz API** (`ahk_...`) i zostaw **Send as: Authorization: Bearer**. Kliknij **Add**.

    ![Podanie klucza API](../assets/screens/mcp-claude-3.png)

Narzędzia AlfaHost pojawią się w rozmowie. Przy pierwszym użyciu Claude zapyta o zgodę na wywołanie narzędzia.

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

W ChatGPT łączniki (connectors) dodaje się w ustawieniach, w trybie developera, jako własny serwer MCP z adresem `https://cp.alfahost.eu/api/mcp`. Dostępność tej opcji i metod logowania zależy od planu i wersji ChatGPT. Jeśli możesz podać własny nagłówek `Authorization: Bearer ahk_...` lub klucz API, użyj go. Jeśli dostępne jest tylko OAuth albo brak uwierzytelniania, tego serwera tam nie podłączysz. Wtedy użyj **Codex** (opis wyżej).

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
