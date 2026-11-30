import math
import random
import time
from math import floor, isnan
import wifi
import socketpool

import json
from time import sleep

import adafruit_minimqtt.adafruit_minimqtt as MQTT
import sys
import env

STATIC = env.STATIC

# CONST VALS
LOG_CHAR_CNT = 60
client = "None"

# REAL STATE
steam_sensor = None
adafruit_sensor = None

# MY STATE

light_lux = 0
rain_analog = 0

# ID DEF
EVERY_ID = "<every>"
MY_ID = "none"

def get_arg_id(argv):
    for a in argv[1:]:
        if a.startswith("--id="):
            return a[5:]
    return None

def print_with_style(text, char_cnt = LOG_CHAR_CNT):
    text = text.strip()
    char = '-'
    chars = math.floor((char_cnt - len(text) - 2)/2)
    print(char * chars + " " + text + " " + char * chars)


def read_id_file():
    try:
        with open(env.ID_FILEPATH, 'r') as file:
            text = file.read()
            if text == "":
                raise ValueError("Id not stored in id.txt")
            return text
    except OSError or ValueError:
        content = ''
        reg_id = "tried-to-register-id-no-implementation"
        if not reg_id:
            raise Exception("No server no id file or id in file")
        with open(env.ID_FILEPATH, 'w') as file:
            file.write(reg_id)
        return reg_id

def get_my_id():
    arg_id = get_arg_id(sys.argv)
    if arg_id:
        return arg_id
    return read_id_file()

def get_path_status():
    return f"devices/roof/{MY_ID}/status"

def get_path_state():
    return f"devices/roof/{MY_ID}/state"

def get_initial_state(mqtt_client, timeout_ms=1000):
    global light_lux, rain_analog
    received = []

    print_with_style("INITIAL STATE")
    mqtt_client.on_message = lambda _client, topic, msg: received.append(msg)
    mqtt_client.connect()
    try:
        mqtt_client.connect()
        mqtt_client.subscribe(get_path_state())

        deadline = time.monotonic() + timeout_ms / 1000
        while not received:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                break
            mqtt_client.loop(timeout=1.0)
    finally:
        mqtt_client.disconnect()

    if not received:
        print("no retained state found")
        print('-' * LOG_CHAR_CNT)
        return

    try:
        data = json.loads(received[0])
    except ValueError:
        print("invalid JSON in state")
        print('-' * LOG_CHAR_CNT)
        return

    print(received[0])

    _light = data.get('light')
    if isinstance(_light, (int, float)):
        print(f"\tLight Intensity: {_light}")
        light_lux = _light

    _rain = data.get('rain')
    if isinstance(_rain, (int, float)):
        print(f"\tRain: {_rain}")
        rain_analog = _rain

    print('-' * LOG_CHAR_CNT)

def process_state():
    global rain_analog, light_lux
    print_with_style("CURRENT STATE", 40)
    print(f"Light Intensity: {light_lux}")
    print(f"Rain: {rain_analog}")
    print("-" * 40)

def on_message(client, topic, msg):
    global rain_analog, light_lux
    print("Message incoming: ", topic, msg)

    _, pr_id, event = topic.split("/")


    process_state()

def publish_state(publisher):
    publisher.publish(
        get_path_state(),
        json.dumps({
            "light": light_lux,
            "rain": rain_analog
        }),
        retain=True,
        qos=1,
    )

def publish_status(publisher):
    publisher.publish(
        get_path_status(),
        json.dumps({
            "online": True
        }).encode(),
        retain=True,
        qos=1,
    )

def get_subscriptions():
    return [
    ]

def subscribe(client):
    print("SUBSCRIBING")
    for sub in get_subscriptions():
        print("\tto topic: ", sub)
        client.subscribe(sub.encode())
#
def init_adafruit():
    if STATIC:
        return None

    import board
    import busio
    import adafruit_veml7700

    i2c = None
    try:
        i2c = busio.I2C(scl=board.GP15, sda=board.GP14)
        sensor = adafruit_veml7700.VEML7700(i2c)
        print("VEML7700 detected")
        return sensor
    except Exception as e:
        print("VEML7700 not found:", e)
        if i2c is not None:
            i2c.deinit()
        return None

def mapped(value, in_min, in_max, out_min, out_max):
    scaled_value = (value - in_min) * (out_max - out_min) / (in_max - in_min) + out_min
    return scaled_value

def get_random(min, max):
    return min + floor((random.random() * (max - min)))

def get_adafruit_data(adafruit):
    return adafruit.autolux

def get_real_data(adafruit):
    return {
        "light": get_adafruit_data(adafruit),
        "rain": mapped(
            steam_sensor.value if steam_sensor is not None else 0,
            0, 65535,
            0, 100
        )
    }

def get_static_data():
    return {
        "light": get_random(0,100),
        "rain": get_random(0,100)
    }

def get_data(adafruit):
    global light_lux, rain_analog
    data = {}
    if env.STATIC:
        data = get_static_data()
    else:
        data = get_real_data(adafruit)

    light_lux = data.get('light')
    rain_analog = data.get('rain')

    process_state()

def print_configuration():
    print("Starting MUJ ROOF firmware")
    print_with_style("CONFIGURATION DATA")
    print("MQTT BROKER and REST HOST: " + env.BROKER_HOST)
    print("MQTT BROKER PORT: " + str(env.BROKER_PORT))
    print("REST PORT: " + str(env.REST_POT))
    print("ID FILE PATH: " +  env.ID_FILEPATH)
    print("STATIC MODE: " + "true" if env.STATIC else "false")
    print("-" * LOG_CHAR_CNT)

def main():
    global MY_ID
    global client
    STATIC = env.STATIC

    print_configuration()

    MY_ID = get_my_id()

    print("MY ID: " + MY_ID)
    print("STATUS PATH: " + get_path_status())
    print("STATE PATH: " + get_path_state())

    client = MQTT.MQTT( broker = env.BROKER_HOST, port = env.BROKER_PORT, socket_pool=socketpool.SocketPool(wifi.radio))

    get_initial_state(client)

    client.on_message = on_message
    client.will_set(
        get_path_status(),
        json.dumps({
            "online": False
        }).encode(),
        retain = True,
        qos = 1
    )

    client.connect()

    subscribe(client)

    publish_status(client)

    publish_state(client)

    while True:
        get_data(adafruit_sensor)
        publish_state(client)
        sleep(5)


def connect_to_wifi(env):
    import wifi
    print_with_style("WIFI CONFIG")
    print("SSID:", env.WIFI_SSID)

    last_error = None
    for attempt in range(1, 4):
        try:
            print("Connecting, attempt", attempt)
            wifi.radio.connect(env.WIFI_SSID, env.WIFI_PASSWORD, timeout=10)
            break
        except ConnectionError as e:
            last_error = e
            print("Connect failed:", e)
            time.sleep(1)
    else:
        raise RuntimeError("WiFi failed: %s" % last_error)

    print("Connected:")
    print("  IP:     ", wifi.radio.ipv4_address)
    print("  Subnet: ", wifi.radio.ipv4_subnet)
    print("  Gateway:", wifi.radio.ipv4_gateway)
    print("  DNS:    ", wifi.radio.ipv4_dns)

def real_config():
    global steam_sensor, adafruit_sensor

    adafruit_sensor = None if STATIC else init_adafruit()
    if not STATIC and adafruit_sensor is None:
        raise SystemExit("No sensor found, exiting...")

    if not STATIC:
        import board
        from analogio import AnalogIn
        steam_sensor = AnalogIn(board.GP27)

if __name__ == "__main__":
    while True:
        try:
            print(sys.platform)
            if sys.platform == "esp32" or sys.platform == "rp2" or sys.platform == "RP2350":
                connect_to_wifi(env)
                real_config()
            main()
        except Exception as e:
            print("Crashed:", e)
            time.sleep(2)
