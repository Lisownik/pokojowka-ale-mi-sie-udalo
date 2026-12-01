# Module: `Pokojówka`

> Pobiera dane: temperatury, ciśnienia, jakości powietrza oraz wilgotności powietrza

| Pole            | Wartość                        |
|-----------------|--------------------------------|
| **Typ**         | `sensor`                       |
| **Technologia** | MicroPython                    |
| **Urządzenie**  | Raspberry Pi Pico 2 W (RP2350) |

---

## 1. Założenie systemu

To urządzenie, które za pomocą jednego czujnika zbiera dane:
- Temperatury w pomieszczeniu
- Ciśnienia w pomieszczeniu
- Jakości powietrza
- Wilgotności powietrza

Interpretuje te dane i wysyłaje do serwera za pomocą serwera MQTT

### 1.1 Działanie systemu

```mermaid
flowchart LR
    S["Sensor<br/>(BME680)"] -->|I2C| P["RPi Pico 2 W"]
    P -->|MQTT| B[("Serwer MQTT")]
```

## 2. Hardware

> Schemat systemu
> 
![Schemat pokojowki](../../docs/pokojowka/pokojowka-circuit.png)


### 2.1 Komponenty

| Part         | Model  | Interfejs | Link                                                                                                                                                                                                |
|--------------|--------|-----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Sensor 4 w 1 | BME680 | I2C       | [link](https://botland.com.pl/czujniki-multifunkcyjne/10872-bme680-czujnik-temperatury-wilgotnosci-cisnienia-i-gazu-i2cspi-stemma-qtqwiic-adafruit-3660-5904422316914.html#product_tab_description) |


## 3. Działanie

### 3.1 Styl działania

- [x] Pobierania danych raz na `5` sekund
- [ ] On-demand (za pomocą komendy MQTT)

### 3.2 Lifecycle

1. `init_adafruit()` – konfiguracja
2. `main()` - główne działanie - wysyłanie danych co `5` sekund
3. `client.disconnect()` - zakończenie połączenia z serwerem MQTT

## 4. Firmware

### 4.1 Konfiguracja

| Key         | Type   | Default   | Reprezentacja      | Description                                 |
|-------------|--------|-----------|--------------------|---------------------------------------------|
| `API_URL`   | string | localhost | URL                | URL serwera                                 |
| `MQTT_PORT` | int    | 1883      | 0-9999             | Port serwera MQTT                           |
| `REST_PORT` | int    | 1234      | 0-9999             | Port REST API                               |
| `STATIC`    | string | true      | "true" lub "false" | Stan czy program ma pobierać prawdziwe dane |

### 4.3 Dependencies

- paho-mqtt @2.1.0
- board @1.0
- adafruit-circuitpython-bme680 @3.7.16
- requests @2.32.1

---

## 5. Dane oraz Sieć

### 5.1 Struktura danych (sensor → MQTT)

> Payload przesyłany przez sieć:

| Pole          | Typ | Unit | Skala       | Opis                                 |
|---------------|-----|------|-------------|--------------------------------------|
| `temperature` | int | °C   | -40 - 85    | Temperatura zmierzona w danym pokoju |
| `quality`     | int | Ohm  | 100 - 50000 | Jakość powietrza w danym pokoju      |
| `pressure`    | int | hPa  | 300 - 1100  | Ciśnienie zmierzone w danym pokoju   |
| `humidity`    | int | %    | 10 - 90     | Wilgotność powietrza w danym pokoju  |



Przykład:

```json
{
  "temperature": 39,
  "humidity": 28,
  "pressure": 999,
  "quality": 23229
}
```

### 5.2 Komendy MQTT

> #### Brak

### 5.3 Pełny payload zwracany przez serwer

```json
{
  "id": "room_8dcc_ddcc",
  "type": "room",
  "online": true,
  "lastSeen": 1796128259664,
  "state": {
    "temperature": 39,
    "humidity": 28,
    "pressure": 999,
    "quality": 23229
  },
  "name": "room_Jellyfish_9db3"
}
```

## 6. Autor -  **Szymon Żelazny**