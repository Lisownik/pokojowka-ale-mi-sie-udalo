# Module: `Smart LED`

> Zarządza pojedynczą białą diodą LED

| Pole            | Wartość                        |
|-----------------|--------------------------------|
| **Typ**         | `aktuator`                     |
| **Technologia** | MicroPython                    |
| **Urządzenie**  | Raspberry Pi Pico 2 W (RP2350) |

---

## 1. Założenie systemu

To urządzenie, które za pomocą komend serwera MQTT zarządza diodą LED

### 1.1 Działanie systemu

```mermaid
flowchart LR
    P["RPi Pico 2 W"] -->|PWM| S["Dioda LED"]
    P -->|MQTT| B[("Serwer MQTT")]
```

## 2. Hardware

> Schemat systemu
>
![Schemat pokojowki](../../docs/led/led-circuit.png)


### 2.1 Komponenty

| Part            | Model | Interfejs | Link                                                                                     |
|-----------------|-------|-----------|------------------------------------------------------------------------------------------|
| Biała Dioda LED | LED   | PWM       | [link](https://kamami.pl/jednokolorowe/586781-led-5mm-biala-1000-szt-5906623463169.html) |


## 3. Działanie

### 3.1 Styl działania

- [ ] Pobierania danych raz na `5` sekund
- [x] On-demand (za pomocą komendy MQTT)

### 3.2 Lifecycle

1. `real_config()` – konfiguracja PWM do zarządzania LEDem
2. `main()` - główne działanie - odpowiadanie na komendy MQTT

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

| Pole          | Typ     | Unit    | Skala          | Opis                                  |
|---------------|---------|---------|----------------|---------------------------------------|
| `brightness`  | int     | % * 100 | 0 - 100        | Jasność z jaką ma świecić LED         |
| `power`       | boolean | boolean | true lub false | Stan, czy LED ma świecić              |
| `temperature` | int     | Kelvin  | 2700 - 4500    | Temperatura z jaką ma świecić LED RGB |



Przykład:

```json
{
  "brightness": 80,
  "power": true, 
  "temperature": 2700
}
```

### 5.2 Komendy MQTT

| Topic                    | Payload              | Opis                                    |
|--------------------------|----------------------|-----------------------------------------|
| `events/<id>/on`         | {}                   | Włącz LEDa                              |
| `events/<id>/off`        | {}                   | Wyłącz LEDa                             |
| `events/<id>/brightness` | { "brightnes": int } | Zmień jasność z jaką ma świecić się LED |


### 5.3 Pełny payload zwracany przez serwer

```json
{
  "id": "led_1",
  "type": "smart_led",
  "online": true,
  "lastSeen": 1796128259664,
  "state": {
    "brightness": 80,
    "power": true,
    "temperature": 2700
  },
  "name": "led_satysfakcji"
}
```

## 6. Autor -  **Szymon Żelazny**