export const static_module_types = {
  room: {
    isIdNeeded: true,
    events: ["hot", "cold", "bad_air"],
    actions: []
  },
  window: {
    isIdNeeded: true,
    events: [],
    actions: ["open", "close"]
  },
  mobile: {
    isIdNeeded: false,
    events: ["go-in", "go-out", "programmed"],
    actions: [""]
  },
  heater: {
    isIdNeeded: true,
    events: [],
    actions: ["on", "off"]
  },
  smart_led: {
    isIdNeeded: true,
    events: [],
    actions: ["on", "off"],
  },
  roof: {
    isIdNeeded: false,
    events: [
      "dark",
      "sunny",
      "rain",
      "rain-stop"
    ],
    actions: []
  },
  door: {
    isIdNeeded: false,
    events: [
      "near-door"
    ],
    actions: ["open", "close"]
  }
}

export const anyID = "<any>"


export const modules = [
  { id: "1234", type: "pokojowka" },
  { id: "GBASDE1", type: "pokojowka" },
  { id: "ABCD", type: "okno" },
  { id: "DCBA", type: "okno" },
  { id: "123asd", type: "okno" },
  { id: anyID, type: "mobile" },
]