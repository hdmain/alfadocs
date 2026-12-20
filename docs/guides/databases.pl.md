# Bazy danych MySQL

Plany zawierają określoną liczbę baz MySQL (widać ją w opisie planu). Bazy możesz tworzyć sam w panelu serwera.

## Tworzenie bazy

1. Otwórz serwer i zakładkę **Bazy danych**.
2. Wpisz nazwę (litery, cyfry i `_`) i kliknij **Utwórz bazę danych**.
3. Panel pokaże **hasło tylko raz**: nazwa bazy, użytkownik, host i hasło. Zapisz je od razu przyciskiem **Kopiuj hasło**.

![Lista baz danych](../assets/screens/server-databases.jpg)

![Nowa baza i jednorazowe hasło](../assets/screens/server-databases-created.jpg)

## Połączenie

Użyj danych z tabeli: **Host** (adres i port), **Użytkownik** oraz hasła. Przykład w terminalu:

```bash
mysql -h ADRES_HOSTA -P 3306 -u UZYTKOWNIK -p NAZWA_BAZY
```

W aplikacji (np. wtyczce Minecrafta lub bocie) wpisz te same wartości w konfiguracji bazy.

## Nowe hasło i usuwanie

- **Nowe hasło** - generuje nowe hasło (stare przestaje działać). Zaktualizuj je w konfiguracji aplikacji.
- **Usuń** - kasuje bazę i **wszystkie jej dane**. Tej operacji nie da się cofnąć.

!!! info "Limit baz"
    Po wyczerpaniu limitu planu panel zwróci błąd przy tworzeniu kolejnej bazy. Usuń niepotrzebną bazę albo wybierz większy plan.
