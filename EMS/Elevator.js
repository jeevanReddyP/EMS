const MovingState = require("./states/MovingState")
const OpenDoorState = require("./states/OpenDoorState")
const CloseDoorState = require("./states/CloseDoorState")

class Elevator {
  constructor(id, startFloor = 1, system = null) {
    this.id = id
    this.currentFloor = startFloor
    this.targetFloors = []
    this.direction = "idle"
    this.state = new CloseDoorState(this)
    this.stateName = "CloseDoor"
    this.system = system
    this.peopleCount = 0
    this.weight = 0
    this.maxPeople = 8
    this.maxWeight = 680
    this.movementTimer = null
  }

  setState(state) {
    this.state = state
    this.stateName = state.constructor.name.replace("State", "")
  }

  canAcceptRequest(request) {
    if (this.isFullFor(request.passengerInfo)) return false
    if (this.stateName === "CloseDoor") return true
    if (this.stateName === "OpenDoor") {
      if (this.currentFloor === request.from) return true
      return false
    }
    if (this.stateName === "Moving") {
      if (this.isMovingInDirection(request.direction) && this.willPassFloor(request.from)) return true
      return false
    }
    return false
  }

  assignRequest(request) {
    if (this.isFullFor(request.passengerInfo)) {
      console.log(`Elevator ${this.id} cannot accept request, capacity full`)
      return false
    }
    if (!this.targetFloors.includes(request.from)) this.targetFloors.push(request.from)
    if (!this.targetFloors.includes(request.to)) this.targetFloors.push(request.to)
    if (this.currentFloor === request.from) {
      this.openDoorImmediate(request)
      return true
    }
    this.sortTargets()
    if (this.stateName !== "Moving") {
      this.state.changeToMoving()
    }
    return true
  }

  sortTargets() {
    if (this.direction === "up") this.targetFloors.sort((a, b) => a - b)
    else if (this.direction === "down") this.targetFloors.sort((a, b) => b - a)
    else {
      const next = this.targetFloors[0]
      if (next > this.currentFloor) this.direction = "up"
      else if (next < this.currentFloor) this.direction = "down"
    }
  }

  stepOneFloor() {
    if (this.targetFloors.length === 0) {
      this.direction = "idle"
      this.state.changeToCloseDoor()
      if (this.system) this.system.notifyIdle(this)
      return
    }
    const nextTarget = this.targetFloors[0]
    if (this.currentFloor < nextTarget) {
      this.currentFloor++
      this.direction = "up"
    } else if (this.currentFloor > nextTarget) {
      this.currentFloor--
      this.direction = "down"
    }
    if (this.currentFloor === nextTarget) {
      this.targetFloors.shift()
      this.state.changeToOpenDoor()
    }
  }

  isMovingInDirection(dir) {
    if (dir === "none") return false
    return this.direction === dir
  }

  willPassFloor(floor) {
    if (this.direction === "up" && this.currentFloor <= floor) return true
    if (this.direction === "down" && this.currentFloor >= floor) return true
    return false
  }

  openDoorImmediate(request) {
    this.state.changeToOpenDoor()
  }

  isFullFor(passengerInfo) {
    const newPeople = this.peopleCount + (passengerInfo.people || 0)
    const newWeight = this.weight + (passengerInfo.weight || 0)
    return newPeople > this.maxPeople || newWeight > this.maxWeight
  }

  boardPassengers(passengerInfo) {
    if (this.isFullFor(passengerInfo)) {
      console.log(`Elevator ${this.id} reached capacity, passengers must wait`)
      return false
    }
    this.peopleCount += passengerInfo.people || 0
    this.weight += passengerInfo.weight || 0
    return true
  }

  alightPassengers(people, weight) {
    this.peopleCount = Math.max(0, this.peopleCount - (people || 0))
    this.weight = Math.max(0, this.weight - (weight || 0))
  }
}

module.exports = Elevator
