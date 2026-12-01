import math
import random
import time
from math import floor, isnan

import json
from time import ticks_ms, ticks_diff, sleep_ms

from umqtt.simple import MQTTClient
import sys
import env
from lib.net import connect_to_wifi

import utime

LOG_CHAR_CNT = 60
client = "None"

# REAL STATE
pinout = 16
heater = None



# MY STATE
temperature_goal = 20.0
sensor_temperature = 20.0
power = True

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

def get_initial_state(client, timeout_ms=1000):
    global power, temperature_goal, sensor_temperature
    received = []

    print_with_style("INITIAL STATE")
    client.set_callback(lambda topic, msg: received.append(msg))
    client.connect()
    try:
        client.connect()
        client.subscribe(get_path_state())

        start = ticks_ms()
        while not received and ticks_diff(ticks_ms(), start) < timeout_ms:
            client.check_msg()
            sleep_ms(50)
    except Exception as e:
        print("MQTT error:", e)
    finally:
        client.disconnect()

    if not received:
        print("no retained state found")
        print('-' * LOG_CHAR_CNT)
        return

    try:
        data = json.loads(received[0].decode())
    except ValueError:
        print("invalid JSON in state")
        print('-' * LOG_CHAR_CNT)
        return

    print(received[0].decode())

    p = data.get('power')
    if isinstance(p, bool):
        print(f"\tPOWER: {p}")
        power = p

    t = data.get('temperatureGoal')
    if isinstance(t, (int, float)) and not isnan(t):
        print(f"\tTEMPERATURE GOAL: {t}")
        temperature_goal = t

    s = data.get('temperature')
    if isinstance(s, (int, float)) and not isnan(s):
        print(f"\tSENSOR TEMPERATURE: {s}")
        sensor_temperature = s


    print('-' * LOG_CHAR_CNT)


def get_path_status():
    return f"devices/heater/{MY_ID}/status".encode()

def get_path_state():
    return f"devices/heater/{MY_ID}/state".encode()

def process_state():
    global power
    global temperature_goal
    print_with_style("CURRENT STATE", 40)
    print(f"power state: {'on' if power else 'off'}")
    print(f"temperature goal: {temperature_goal}")
    print("-" * 40)

    if env.STATIC:
        return

    heater.value(1 if power else 0)

def on_message(topic, msg):
    print("Message incoming: ", topic.decode(), msg.decode())

    _, id, event = topic.decode().split("/")

    global power
    global temperature_goal

    if event == "on":
        power = True
    elif event == "off":
        power = False
    elif event == "temperature":
        new_temperature = json.loads(msg.decode())['temperatureGoal']
        if not isnan(new_temperature):
            temperature_goal = new_temperature

    process_state()
    if client:
        publish_state(client)

def get_subscriptions():
    return [
        f"events/{MY_ID}/on",
        f"events/{MY_ID}/off",
        f"events/{MY_ID}/temperature",
        f"events/heater-{EVERY_ID}/on",
        f"events/heater-{EVERY_ID}/off",
        f"events/heater-{EVERY_ID}/temperature",
    ]

def subscribe(client):
    print("SUBSCRIBING")
    for sub in get_subscriptions():
        print("\tto topic: ", sub)
        client.subscribe(sub.encode())

def getRandom(_min, _max):
    return _min + floor((random.random() * (_max - _min)))


def publish_state(publisher):
    publisher.publish(
        get_path_state(),
        json.dumps({
            "power": power,
            "temperatureGoal": temperature_goal,
            "temperature": sensor_temperature
        }).encode(),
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

def print_configuration():
    print("Starting Heater firmware")
    print_with_style("CONFIGURATION DATA")
    print("MQTT BROKER and REST HOST: " + env.BROKER_HOST)
    print("MQTT BROKER PORT: " + str(env.BROKER_PORT))
    print("REST PORT: " + str(env.REST_POT))
    print("ID FILE PATH: " +  env.ID_FILEPATH)
    print("STATIC MODE: " + "true" if env.STATIC else "false")
    print("-" * LOG_CHAR_CNT)

d_time = 0

def main():
    global d_time
    global MY_ID
    global client
    print_configuration()

    MY_ID = get_my_id()

    print("MY ID: " + MY_ID)
    print("STATUS PATH: " + get_path_status().decode())
    print("STATE PATH: " + get_path_state().decode())

    client = MQTTClient(f"heater-client-{MY_ID}", env.BROKER_HOST, env.BROKER_PORT)

    get_initial_state(client)

    client.set_callback(on_message)
    client.set_last_will(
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

    print("Now listening for messages")

    sensor_ms_callback = 3_000
    d_time = utime.ticks_ms()

    global sensor_temperature
    while True:
        client.check_msg()
        ticks = utime.ticks_ms()
        if ticks - d_time > sensor_ms_callback:
            d_time = ticks
            sensor_temperature = getRandom(10, 30)
            publish_state(client)



def real_config():
    global heater
    from machine import Pin, PWM
    heater = Pin(pinout, Pin.OUT)

if __name__ == "__main__":
    while True:
        try:
            if sys.platform == "esp32" or sys.platform == "rp2":
                connect_to_wifi(env)
                real_config()
            main()
        except Exception as e:
            print("Crashed:", e)
            time.sleep(2)