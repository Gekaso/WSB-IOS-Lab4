# Pogoda Tu i Teraz - Miniaplikacja Expo

### Cel aplikacji

[cite_start]Aplikacja służy do szybkiego sprawdzania aktualnych warunków pogodowych oraz prognozy godzinowej na podstawie dokładnej lokalizacji GPS użytkownika.

### Wykorzystane dane i API

- [cite_start]**Lokalizacja (Urządzenie):** Wykorzystano moduł `expo-location` do pobrania współrzędnych geograficznych (szerokość i długość)[cite: 379, 403, 569].
- [cite_start]**Pogoda (Publiczne API):** Dane pobierane są z darmowego API Open-Meteo (current_weather oraz hourly forecast)[cite: 386, 578].

### Przepływ danych

1.  [cite_start]Aplikacja prosi o uprawnienia do lokalizacji przy starcie[cite: 396].
2.  [cite_start]Po uzyskaniu zgody pobierane są współrzędne GPS urządzenia[cite: 390].
3.  [cite_start]Współrzędne przesyłane są w zapytaniu do serwera Open-Meteo[cite: 391, 397].
4.  [cite_start]Odebrane dane JSON są parsowane i wyświetlane w interfejsie (temperatura, wiatr, opad oraz lista godzinowa)[cite: 392, 398].

### Obsługa błędów

Aplikacja posiada logikę `try-catch`, która wykrywa:

- [cite_start]Brak uprawnień do GPS (wyświetla komunikat o konieczności zmiany ustawień)[cite: 361, 393].
- [cite_start]Problemy z siecią lub błąd odpowiedzi API[cite: 413, 259].

### Rozszerzenia własne

- [cite_start]Implementacja przycisku do ręcznego odświeżania lokalizacji i danych pogodowych[cite: 394].
- [cite_start]Wyświetlanie dynamicznej listy poziomej z prognozą na najbliższe 24 godziny[cite: 398].
