# Module: `Door`

> Zarządza podgrzewaczem elektrycznym

| Pole            | Wartość                        |
|-----------------|--------------------------------|
| **Typ**         | `aktuator` `sensor`                     |
| **Technologia** | Micropython                    |
| **Urządzenie**  | Raspberry Pi Pico 2 W (RP2350) |

---

## 1. Założenie systemu

To urządzenie, które pobiera dane z czujnika ruchu, interpretuje je oraz wysyłe je na serwer MQTT.
Dodatkowo zarządza frontowymi drzwiami za pomocą silnika servo

### 1.1 Działanie systemu

```mermaid
flowchart LR
    P["RPi Pico 2 W"]
    P -->|PWM| s["Servo motor"]
    R["Czujnik Ruchu"] -->|GPIO| P
    P -->|MQTT| B[("Serwer MQTT")]
    B -->|MQTT| P
```

## 2. Hardware

> Schemat systemu
>
![Schemat pokojowki](../../docs/door/door-circuit.png)


### 2.1 Komponenty

| Part          | Model   | Interfejs | Link                                                                                                                           |
|---------------|---------|-----------|--------------------------------------------------------------------------------------------------------------------------------|
| Servo Motor   | SG-90   | PWM       | [link](https://botland.com.pl/serwa-typu-micro/13128-serwo-sg-90-micro-180-5904422350338.html)                                 |
| Czujnik Ruchu | SEN0171 | GPIO      | [link](https://kamami.pl/czujniki-ruchu/581652-gravity-digital-pir-motion-sensor-czujnik-ruchu-pir-sen0171-5906623434077.html) |


## 3. Działanie

### 3.1 Styl działania

- [x] Pobierania danych raz na `5` sekund
- [x] On-demand (za pomocą komendy MQTT)

### 3.2 Lifecycle

1. `real_config()` – konfiguracja PWM do zarządzania servo motorem oraz GPIO do odczytu danych czujnika ruchu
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

| Pole              | Typ     | Unit    | Skala              | Opis                                  |
|-------------------|---------|---------|--------------------|---------------------------------------|
| `open`            | boolean | boolean | "true" lub "false" | Stan czy drzwi są otwarte             |
| `motion_detected` | boolean | boolean | "true" lub "false" | Stan czy wykryto kogoś przed drzwiami |
| `motion_data`     | int     | cm      | 0 - 700            | Odległość wykrytego ruchu             |

Przykład:

```json
{
  "open": false,
  "motion_detected": true,
  "motion_data": 100
}
```

### 5.2 Komendy MQTT

| Topic               | Payload | Opis          |
|---------------------|---------|---------------|
| `events/<id>/open`  | {}      | Otwórz drzwi  |
| `events/<id>/close` | {}      | Zamknij drzwi |

### 5.3 Pełny payload zwracany przez serwer

```json
{
  "id": "door_1",
  "type": "door",
  "online": true,
  "lastSeen": 1796128259664,
  "state": {
    "open": false,
    "motion_detected": true,
    "motion_data": 100
  },
  "name": "drzwi_satysfakcji"
}
```

## 6. Autor -  **Szymon Żelazny**