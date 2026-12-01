# Module: `Smart Okno`

> Zarządza silnikiem servo

| Pole            | Wartość                        |
|-----------------|--------------------------------|
| **Typ**         | `aktuator`                     |
| **Technologia** | MicroPython                    |
| **Urządzenie**  | Raspberry Pi Pico 2 W (RP2350) |

---

## 1. Założenie systemu

To urządzenie, które za pomocą komend serwera MQTT zarządza silnikiem servo

### 1.1 Działanie systemu

```mermaid
flowchart LR
    P["RPi Pico 2 W"] -->|PWM| S["Servo Motor"]
    P -->|MQTT| B[("Serwer MQTT")]
```

## 2. Hardware

> Schemat systemu
>
![Schemat pokojowki](../../docs/window/window-circuit.png)


### 2.1 Komponenty

| Part        | Model | Interfejs | Link                                                                                           |
|-------------|-------|-----------|------------------------------------------------------------------------------------------------|
| Servo Motor | SG-90 | PWM       | [link](https://botland.com.pl/serwa-typu-micro/13128-serwo-sg-90-micro-180-5904422350338.html) |


## 3. Działanie

### 3.1 Styl działania

- [ ] Pobierania danych raz na `5` sekund
- [x] On-demand (za pomocą komendy MQTT)

### 3.2 Lifecycle

1. `real_config()` – konfiguracja PWM do zarządzania servo motorem
2. `main()` - główne działanie - odpowiadanie na komendy MQTT

## 4. Firmware

### 4.1 Konfiguracja

<table>
<tr><td>Key</td><td>Type</td><td>Default</td><td>Reprezentacja</td><td>Description</td></tr>
<tr><td><code>BROKER_HOST</code></td><td>string</td><td>localhost</td><td>URL</td><td>URL serwera MQTT oraz API</td></tr>
<tr><td><code>MQTT_PORT</code></td><td>int</td><td>1883</td><td>0-9999</td><td>Port serwera MQTT</td></tr>
<tr><td><code>REST_PORT</code></td><td>int</td><td>1234</td><td>0-9999</td><td>Port REST API</td></tr>
<tr><td><code>ID_FILEPATH</code></td><td>string</td><td>&quot;&quot;</td><td>URL</td><td>Lokalne URL do pliku przechowującego id urządzenia</td></tr>
<tr><td><code>STATIC</code></td><td>string</td><td>true</td><td>&quot;true&quot; lub &quot;false&quot;</td><td>Stan czy program ma pobierać prawdziwe dane</td></tr>
<tr><td><code>WIFI_SSID</code></td><td>string</td><td>&quot;&quot;</td><td>SSID</td><td>SSID sieci wifi, do której urządzenie ma się połączyć</td></tr>
<tr><td><code>WIFI_PASSWORD</code></td><td>string</td><td>&quot;&quot;</td><td>HASŁO</td><td>Hasło, którym urządzenie ma się połączyć z siecią wifi</td></tr>
</table>
### 4.3 Dependencies

- umqtt.simple


## 5. Dane oraz Sieć

### 5.1 Struktura danych (sensor → MQTT)

> Payload przesyłany przez sieć:

| Pole   | Typ     | Unit    | Skala          | Opis                                      |
|--------|---------|---------|----------------|-------------------------------------------|
| `open` | boolean | boolean | true lub false | Stan, czy okno jest otwarte czy zamknięte |


Przykład:

```json
{
  "open": true 
}
```

### 5.2 Komendy MQTT

| Topic               | Payload | Opis         |
|---------------------|---------|--------------|
| `events/<id>/open`  | {}      | Otwórz okno  |
| `events/<id>/close` | {}      | Zamknij okno |

### 5.3 Pełny payload zwracany przez serwer

```json
{
  "id": "win_10",
  "type": "window",
  "online": true,
  "lastSeen": 1796128259664,
  "state": {
    "open": true
  },
  "name": "okno_satysfakcji"
}
```

## 6. Autor -  **Szymon Żelazny**