# Kopie zapasowe

Kopia zapasowa to zapis całego serwera w danym momencie. Zrób ją przed aktualizacją, zmianą pluginów albo większą przebudową.

## Tworzenie kopii

1. Wejdź w serwer i otwórz zakładkę **Kopie**.
2. Kliknij **Utwórz kopię** i podaj nazwę (np. "Przed aktualizacją").
3. Poczekaj, aż status zmieni się na **Ukończony**.

![Lista kopii zapasowych](../assets/screens/server-backups.jpg)

## Przywracanie

Przy wybranej kopii kliknij **Przywróć**. Serwer zostanie cofnięty do stanu z kopii, a **bieżące pliki zostaną nadpisane**. Przed przywróceniem zatrzymaj serwer.

## Usuwanie

Przycisk **Usuń** kasuje kopię i zwalnia miejsce w limicie.

!!! info "Limity"
    Liczba kopii zależy od planu (np. 3). Gdy limit jest wyczerpany, usuń starą kopię, aby utworzyć nową.

!!! tip "Dobre praktyki"
    - Zrób kopię przed każdą większą zmianą.
    - Ważne dane trzymaj także u siebie (pobierz je przez [SFTP](sftp.md)).
    - Możesz zautomatyzować kopie w zakładce **Harmonogramy**.
