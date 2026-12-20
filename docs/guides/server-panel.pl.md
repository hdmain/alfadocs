# Panel serwera: konsola, start, stop, pliki

Kliknij serwer w menu **Serwery**, aby wejść do jego panelu. U góry widzisz nazwę, status, adres i przyciski zasilania.

## Zasilanie

- **Start** - uruchamia serwer,
- **Restart** - zatrzymuje i uruchamia ponownie,
- **Stop** - bezpieczne zatrzymanie (serwer zapisuje dane),
- **Kill** - natychmiastowe ubicie procesu. Używaj tylko, gdy serwer się zawiesił; może to uszkodzić świat gry.

Pod spodem są liczniki: CPU, pamięć, dysk, sieć i czas działania.

## Konsola

Zakładka **Konsola** pokazuje logi na żywo. W polu na dole wpisz komendę (np. `say Hello`, `op Nick`) i kliknij **Wyślij**.

![Konsola serwera](../assets/screens/server-console.jpg)

!!! warning "EULA Minecrafta"
    Na nowym serwerze Minecraft panel pokaże żółty baner **Wymagana EULA Minecraft**. Kliknij **Przejrzyj EULA** i zaakceptuj ją, inaczej serwer się nie uruchomi.

## Pliki

W zakładce **Pliki** przeglądasz katalog serwera, tworzysz foldery, przesyłasz pliki (przycisk **Prześlij** albo przeciągnięcie myszą), kompresujesz i usuwasz zaznaczone pozycje. Dla większych transferów użyj przycisku **SFTP**, który pokaże dane połączenia (zobacz [SFTP](sftp.md)).

![Menedżer plików](../assets/screens/server-files.jpg)

## Pozostałe zakładki

| Zakładka | Do czego służy |
|---|---|
| Pluginy | instalacja pluginów (serwery z katalogiem `plugins`) |
| Sieć | adres i porty serwera |
| Uruchamianie | zmienne startowe, np. wersja |
| Kopie | [kopie zapasowe](backups.md) |
| Bazy danych | [bazy MySQL](databases.md) |
| Harmonogramy | zadania cykliczne (np. restart co noc) |
| Subkonta | dostęp dla innych osób bez dzielenia się hasłem |
| Aktywność | historia działań na serwerze |
