# Module: `Roof`

> Z czujników pobiera dane o: pogodzie (opadach) oraz o nasłonecznieniu

| Pole            | Wartość                        |
|-----------------|--------------------------------|
| **Typ**         | `sensor`                       |
| **Technologia** | CircuitPython                  |
| **Urządzenie**  | Raspberry Pi Pico 2 W (RP2350) |

---

## 1. Założenie systemu

To urządzenie, które za pomocą komend serwera MQTT zarządza silnikiem servo

### 1.1 Działanie systemu

```mermaid
flowchart LR
    S["Czujnik Światła</br>(VEML7700)"] -->|I2C| P["RPi Pico 2 W"]
    s["Czujnik Opadów"] -->|Analog| P
    P -->|MQTT| B[("Serwer MQTT")]
```

## 2. Hardware

> Schemat systemu
>
![Schemat pokojowki](../../docs/roof/roof-circuit.png)


### 2.1 Komponenty

| Part            | Model    | Interfejs | Link                                                                                                                                                               |
|-----------------|----------|-----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Czujnik Światła | VEML7700 | I2C       | [link](https://kamami.pl/czujniki-swiatla-i-koloru/1178569-stemma-qt-right-angle-veml7700-lux-sensor-modul-z-czujnikiem-natezenia-swiatla-5378-5906623431007.html) |
| Czujnik opadów  | ?        | Analog    | [link](https://kamami.pl/czujniki-poziomu-cieczy/1182209-modul-z-czujnikiem-opadow-5906623445707.html)                                                             | 


## 3. Działanie

### 3.1 Styl działania

- [x] Pobierania danych raz na `5` sekund
- [ ] On-demand (za pomocą komendy MQTT)

### 3.2 Lifecycle

1. `real_config()` – konfiguracja PWM do zarządzania servo motorem
2. `main()` - główne działanie - pobieranie danych z czujników i ich wysyłanie

## 4. Firmware

### 4.1 Konfiguracja
| Key             | Type   | Default   | Reprezentacja      | Description                                            |
|-----------------|--------|-----------|--------------------|--------------------------------------------------------|
| `BROKER_HOST`   | string | localhost | URL                | URL serwera MQTT oraz API                              |
| `MQTT_PORT`     | int    | 1883      | 0-9999             | Port serwera MQTT                                      |
| `REST_PORT`     | int    | 1234      | 0-9999             | Port REST API                                          |
| `ID_FILEPATH`   | string | ""        | URL                | Lokalne URL do pliku przechowującego id urządzenia     |
| `STATIC`        | string | true      | "true" lub "false" | Stan czy program ma pobierać prawdziwe dane            |
| `WIFI_SSID`     | string | ""        | SSID               | SSID sieci wifi, do której urządzenie ma się połączyć  |
| `WIFI_PASSWORD` | string | ""        | HASŁO              | Hasło, którym urządzenie ma się połączyć z siecią wifi |


### 4.3 Dependencies

- adafruit_minimqtt


## 5. Dane oraz Sieć

### 5.1 Struktura danych (sensor → MQTT)

> Payload przesyłany przez sieć:

| Pole    | Typ | Unit | Skala      | Opis                   |
|---------|-----|------|------------|------------------------|
| `light` | int | lux  | 0 - 120Klx | Poziom nasłonecznienia |
| `rain`  | int | %    | 0 - 100    | Poziom opadów          |


Przykład:

```json
{
  "light": 30,
  "rain": 10
}
```

### 5.2 Komendy MQTT

> #### Brak

### 5.3 Pełny payload zwracany przez serwer

```json
{
  "id": "roof_1",
  "type": "roof",
  "online": true,
  "lastSeen": 1796128259664,
  "state": {
    "light": 30,
    "rain": 10
  },
  "name": "roof_satysfakcji"
}
```

## 6. Autor -  **Szymon Żelazny**