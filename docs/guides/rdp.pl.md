# Pulpit zdalny (RDP)

RDP służy do połączenia z serwerem **Windows**. Dane (IP, użytkownik, hasło) znajdziesz w panelu AlfaHost.

## Czego potrzebujesz

- Adres IP serwera
- Użytkownik (np. `Administrator`)
- Hasło
- Port RDP — domyślnie **3389**

## ClientOSH

ClientOSH ma wbudowany klient RDP (FreeRDP) w tym samym oknie co SSH/SFTP.

1. Pobierz z [Releases](https://github.com/hdmain/clientosh/releases).
2. Utwórz sesję **RDP**.
3. Podaj host, użytkownika i hasło.
4. Połącz się — pulpit renderuje się w panelu aplikacji.

```bash
clientosh rdp Administrator@203.0.113.10 --name windows
```

## Windows — Połączenie pulpitu zdalnego

1. Wciśnij `Win + R`, wpisz `mstsc` i Enter.
2. W polu Komputer wpisz IP serwera.
3. Połącz → podaj użytkownika i hasło.
4. Zaakceptuj certyfikat przy pierwszym połączeniu.

## macOS

1. Zainstaluj [Microsoft Remote Desktop](https://apps.apple.com/app/microsoft-remote-desktop/id1295203466) z App Store.
2. Dodaj PC → wpisz IP i dane logowania.
3. Połącz się.

## Linux

Możesz użyć **Remmina**, **FreeRDP** albo ClientOSH:

```bash
xfreerdp /u:Administrator /v:203.0.113.10
```

## Typowe problemy

| Objaw | Co sprawdzić |
| --- | --- |
| Timeout | IP, czy VPS działa, firewall / port 3389 |
| Odmowa logowania | Hasło, nazwa użytkownika, layout klawiatury |
| Czarny ekran | Poczekaj chwilę lub zrestartuj VPS w panelu |
