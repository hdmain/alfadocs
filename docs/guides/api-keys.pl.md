# Klucze API

API klienta pozwala sterować usługami ze skryptów i innych narzędzi: serwerami, plikami, zasilaniem, wsparciem i portfelem.

## 1. Włącz dostęp przez API

W **Ustawienia → API** włącz **Włącz dostęp przez API**. Dopóki opcja jest wyłączona, klucze są odrzucane.

Opcja **Zezwól na zakupy** dodatkowo pozwala kluczom kupować i przedłużać serwery z portfela. Zostaw ją wyłączoną, jeśli klucz ma tylko zarządzać tym, co już masz.

![Ustawienia API](../assets/screens/settings-api.jpg)

## 2. Utwórz klucz

Utwórz nowy klucz i **skopiuj go od razu**: jest pokazywany tylko raz. Kluczy nie traktuj jak hasła do skrzynki: nie wklejaj ich na czatach ani do publicznych repozytoriów.

## 3. Użyj klucza

Adres bazowy to `https://cp.alfahost.eu/api/v1`. Klucz przekazujesz nagłówkiem `Authorization: Bearer` albo `X-Api-Key`:

```bash
curl -H "Authorization: Bearer TWOJ_KLUCZ" https://cp.alfahost.eu/api/v1/
```

Pełny opis endpointów pobierzesz przyciskiem **Pobierz dokumentację** na tej samej stronie.

!!! note "Czego klucz nie zrobi"
    Klucz nie zmieni hasła, nie wyłączy dodatkowego kodu logowania, nie zarządza urządzeniami i nie tworzy nowych kluczy. Te rzeczy robisz wyłącznie w panelu.

!!! tip "Wyciek klucza"
    Usuń klucz w panelu i utwórz nowy. Stary natychmiast przestanie działać.
