# Module: `Heater`

> Zarządza podgrzewaczem elektrycznym

| Pole            | Wartość                        |
|-----------------|--------------------------------|
| **Typ**         | `aktuator`                     |
| **Technologia** | Micropython                    |
| **Urządzenie**  | Raspberry Pi Pico 2 W (RP2350) |

---

## 1. Założenie systemu

To urządzenie, które za pomocą komend serwera MQTT zarządza elektrycznym podgrzewaczem

### 1.1 Działanie systemu

```mermaid
flowchart LR
    P["RPi Pico 2 W"]
    P -->|PWM| s["Podgrzewacz"]
    P -->|MQTT| B[("Serwer MQTT")]
    B -->|MQTT| P
```

## 2. Hardware

> Schemat systemu
>
![Schemat pokojowki](../../docs/heater/heater-circuit.png)


### 2.1 Komponenty

| Part                                 | Model         | Interfejs | Link                                                                                                          |
|--------------------------------------|---------------|-----------|---------------------------------------------------------------------------------------------------------------|
| Elektrycznie sterowana mata grzewcza | Mata Grzewcza | PWM       | [link](https://allegro.pl/oferta/mata-grzejna-5w-9-5x6-5cm-usb-do-terrarium-do-ogrzewania-gadow-13826328551l) |

## 3. Działanie

### 3.1 Styl działania

- [ ] Pobierania danych raz na `5` sekund
- [x] On-demand (za pomocą komendy MQTT)

### 3.2 Lifecycle

1. `real_config()` – konfiguracja PWM do zarządzania podgrzewaczem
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

- umqtt.simple


## 5. Dane oraz Sieć

### 5.1 Struktura danych (sensor → MQTT)

> Payload przesyłany przez sieć:

| Pole              | Typ     | Unit    | Skala              | Opis                                           |
|-------------------|---------|---------|--------------------|------------------------------------------------|
| `power`           | boolean | boolean | "true" lub "false" | Stan czy podgrzewacz jest włączony             |
| `temperature`     | int     | °C      | -20 - 60           | Aktualna temperatura                           |
| `temperatureGoal` | int     | °C      | -20 - 60           | Cel do jakiej temperatury podgrzewacz ma dojść |

Przykład:

```json
{
  "power": true,
  "temperatureGoal": 22.5,
  "temperature": 21
}
```

### 5.2 Komendy MQTT

| Topic                     | Payload                | Opis                                             |
|---------------------------|------------------------|--------------------------------------------------|
| `events/<id>/on`          | {}                     | Włącz podgrzewacz                                |
| `events/<id>/off`         | {}                     | Wyłącz podgrzewacz                               |
| `events/<id>/temperature` | { "temperature": int } | Zmień do jakiej temperatury ma dążyć podgrzewacz |


### 5.3 Pełny payload zwracany przez serwer

```json
{
  "id": "heater_1",
  "type": "heater",
  "online": true,
  "lastSeen": 1796128259664,
  "state": {
    "power": true,
    "temperatureGoal": 22.5,
    "temperature": 21
  },
  "name": "heater_satysfakcji"
}
```

## 6. Autor -  **Szymon Żelazny**