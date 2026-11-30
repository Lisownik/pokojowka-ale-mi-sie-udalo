import math
import time

import json
from time import sleep

from umqtt.simple import MQTTClient
import sys
import env
from lib.net import connect_to_wifi

import utime

# CONST VALS
LOG_CHAR_CNT = 60
client = "None"

# PIR Digital State

pir_pinout = 14
pir = None

pir_detected = False


# Servo state

servo_pinout = 15

CLOSED_ANGLE = 30
OPENED_ANGLE = 120

current_angle = 90.0

servo = None

MIN_NS = 500_000
MAX_NS = 2_500_000

# MY STATE

motion_sensor_data = 100
motion_sensor_detected = False
opened = False

# ID DEF
EVERY_ID = "<every>"
MY_ID = "none"


def set_angle(angle):
    global current_angle
    angle = max(0.0, min(180.0, float(angle)))
    pulse_ns = int(MIN_NS + (angle / 180.0) * (MAX_NS - MIN_NS))
    servo.duty_ns(pulse_ns)
    current_angle = angle

def move_to(target_angle, duration_ms, step_ms=20):
    target_angle = max(0.0, min(180.0, float(target_angle)))
    start_angle = current_angle

    if duration_ms <= step_ms:
        set_angle(target_angle)
        return

    steps = int(duration_ms // step_ms)
    angle_step = (target_angle - start_angle) / steps

    for i in range(1, steps + 1):
        set_angle(start_angle + angle_step * i)
        time.sleep_ms(step_ms)

    set_angle(target_angle)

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
    return f"devices/door/{MY_ID}/status".encode()

def get_path_state():
    return f"devices/door/{MY_ID}/state".encode()


def get_initial_state(mqtt_client, timeout_ms=1000):
    received = []

    print_with_style("INITIAL STATE")
    mqtt_client.set_callback(lambda topic, msg: received.append(msg))
    mqtt_client.connect()
    try:
        mqtt_client.subscribe(get_path_state())
        t = 0
        while not received and t < timeout_ms:
            mqtt_client.check_msg()
            t += 50
            sleep(0.05)
    finally:
        mqtt_client.disconnect()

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
    global opened, motion_sensor_data, motion_sensor_detected, current_angle

    _open = data.get('open')
    if isinstance(_open, bool):
        print(f"\tOpened: {_open}")
        opened = _open
        current_angle = OPENED_ANGLE if opened else CLOSED_ANGLE

    _motion_sensor_detected = data.get('motion_detected')
    if isinstance(_motion_sensor_detected, bool):
        print(f"\tMotion Sensor Detected: {_motion_sensor_detected}")
        motion_sensor_detected = _motion_sensor_detected

    _motion_sensor_data = data.get('motion_data')
    if isinstance(_motion_sensor_data, int):
        print(f"\tMotion Sensor Data: {_motion_sensor_data}")
        motion_sensor_data = _motion_sensor_data

    print('-' * LOG_CHAR_CNT)

def process_state():
    global opened, motion_sensor_data, motion_sensor_detected
    print_with_style("CURRENT STATE", 40)
    print(f"Opened state: {opened}")
    print(f"Motion Sensor Data: {motion_sensor_data}")
    print(f"Motion Sensor Detected: {motion_sensor_detected}")
    print("-" * 40)

    move_to(OPENED_ANGLE if opened else CLOSED_ANGLE, 3000)

def on_message(topic, msg):
    global opened
    print("Message incoming: ", topic.decode(), msg.decode())

    _, pr_id, event = topic.decode().split("/")


    opened = event == "open"

    process_state()
    if client:
        publish_state(client)

def publish_state(publisher):
    publisher.publish(
        get_path_state(),
        json.dumps({
            "open": opened,
            "motion_detected": not not pir_detected,
            "motion_data": (not pir_detected) * 100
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

def get_subscriptions():
    return [
        f"events/{MY_ID}/open",
        f"events/{MY_ID}/close",
        f"events/door-{EVERY_ID}/open",
        f"events/door-{EVERY_ID}/close",
    ]

def subscribe(client):
    print("SUBSCRIBING")
    for sub in get_subscriptions():
        print("\tto topic: ", sub)
        client.subscribe(sub.encode())

def print_configuration():
    print("Starting Front Door firmware")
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
    print_configuration()

    MY_ID = get_my_id()

    print("MY ID: " + MY_ID)
    print("STATUS PATH: " + get_path_status().decode())
    print("STATE PATH: " + get_path_state().decode())

    client = MQTTClient(f"window-client-{MY_ID}", env.BROKER_HOST, env.BROKER_PORT)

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

    global pir_detected
    while True:
        client.check_msg()
        ticks = utime.ticks_ms()
        if ticks - d_time > sensor_ms_callback:
            d_time = ticks
            pir_detected = False if env.STATIC else pir.value()
            publish_state(client)

def real_config():
    global servo, pir
    from machine import Pin, PWM
    servo = PWM(Pin(servo_pinout))
    servo.freq(50)

    pir = Pin(pir_pinout, Pin.IN)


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
