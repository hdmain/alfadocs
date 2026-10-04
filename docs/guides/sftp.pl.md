# Przesyłanie plików (SFTP)

SFTP działa przez to samo połączenie SSH - używasz tego samego IP, użytkownika i hasła/klucza.

## ClientOSH

1. Połącz się sesją SSH (albo utwórz sesję SFTP).
2. Kliknij ikonę folderu, żeby otworzyć menedżer plików.
3. Przeglądaj katalogi, uploaduj i pobieraj pliki w tym samym oknie co terminal.

Szybkie otwarcie SSH + SFTP:

```bash
clientosh ssh root@203.0.113.10 --sftp --name vps
```

## WinSCP (Windows)

1. Pobierz [WinSCP](https://winscp.net/).
2. Protokół: **SFTP**, host: IP serwera, port: `22`.
3. Podaj użytkownika i hasło (lub klucz).
4. Połącz się i przeciągaj pliki między panelami.

## FileZilla

1. Zainstaluj [FileZilla](https://filezilla-project.org/).
2. Plik → Menedżer witryn → Nowa witryna.
3. Protokół: **SFTP – SSH File Transfer Protocol**.
4. Host, port `22`, logowanie normalne + hasło lub klucz.
5. Połącz i przenoś pliki.

## Linia poleceń

```bash
sftp root@203.0.113.10
```

Przydatne komendy w sesji SFTP:

```text
ls          # lista plików zdalnych
cd /var/www # zmiana katalogu
put plik.txt
get plik.txt
exit
```

Jednorazowy upload (SCP):

```bash
scp ./strona.zip root@203.0.113.10:/var/www/
```
