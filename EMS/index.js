const ElevatorSystem = require("./ElevatorSystem")

const system = new ElevatorSystem(10, 3)

system.status()

system.requestElevator(5, 9, { people: 2, weight: 150 })
system.requestElevator(1, 7, { people: 3, weight: 210 })
system.requestElevator(8, 2, { people: 1, weight: 70 })
system.requestElevator(3, 10, { people: 4, weight: 320 })
system.requestElevator(1, 2, { people: 2, weight: 150 })

setTimeout(() => {
  system.requestElevator(9, 1, { people: 2, weight: 140 })
  system.status()
}, 4000)

setInterval(() => system.status(), 3000)
