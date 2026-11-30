import {DeviceType} from "./types";
import { z } from 'zod';


const environmentSchema = z.object({
  WSS_PORT: z.coerce.number().default(1234),
  MQTT_URL: z.string().default('mqtt://localhost:1883'),
  REST_PORT: z.coerce.number().default(1234),
  EVENTS_BASE_URL: z.string().default('events'),
  GPT_BASE_URL: z.string().default("http://localhost:11434/v1"),
  GPT_API_KEY: z.string().default(""),
  DEVELOPER_MODE: z.stringbool().default(true),
  DISCORD_TOKEN: z.string().default("Not needed"),
  DISCORD_CLIENT_ID: z.string().default("Not needed"),

  TEMPERATURE_MIN: z.coerce.number().default(18.0),
  TEMPERATURE_MAX: z.coerce.number().default(25.0),

  LIGHT_GT: z.coerce.number().default(4),
  RAIN_GT: z.coerce.number().default(40),
});

export const Environment = environmentSchema.parse(process.env);

export namespace Simple {

  const names = [
    "Aligator",
    "Bear",
    "Cat",
    "Deer",
    "Elephant",
    "Fox",
    "Gecko",
    "Hippo",
    "Impala",
    "Jellyfish",
    "Koala",
    "Lion",
    "Monkey",
    "Nighthawk",
    "Octopus",
    "Panda",
    "Quail",
    "Rabbit",
    "Salmon",
    "Tiger",
    "Unicorn",
    "Vegesalmon",
    "Wuzek",
    "X-Ray",
    "Yak",
    "Zebra"
  ]

  function getRandomAnimalName(){
    return names[random(0, names.length)];
  }

  function random(min: number, max: number) {
    return Math.floor(Math.random() * (max - min)) + min;
  }

  export function id(): string {
    return crypto.randomUUID()
  }

  export function name(type: DeviceType = "room"): string {
    return `${type}_${getRandomAnimalName()}_${random(0,65536).toString(16)}`;
  }
}