const Elevator = require("./Elevator")

class ElevatorSystem {
  constructor(floors = 10, elevatorCount = 2) {
    this.floors = floors
    this.elevators = []
    this.pendingRequests = []
    for (let i = 0; i < elevatorCount; i++) {
      this.elevators.push(new Elevator(i + 1, 1, this))
    }
  }

  requestElevator(fromFloor, toFloor, passengerInfo = { people: 1, weight: 70 }) {
    if (fromFloor < 1 || fromFloor > this.floors || toFloor < 1 || toFloor > this.floors) {
      console.log(`Invalid request floors ${fromFloor} -> ${toFloor}`)
      return
    }
    const direction = toFloor > fromFloor ? "up" : toFloor < fromFloor ? "down" : "none"
    const request = { from: fromFloor, to: toFloor, direction, passengerInfo }
    const assigned = this.assignElevator(request)
    if (!assigned) {
      console.log(`All elevators busy or not suitable. Queuing request ${fromFloor} -> ${toFloor}`)
      this.pendingRequests.push(request)
    }
  }

  assignElevator(request) {
    const candidates = []
    for (const el of this.elevators) {
      if (el.canAcceptRequest(request)) {
        candidates.push(el)
      }
    }
    if (candidates.length === 0) {
      const fallback = this.findBestFallback(request)
      if (fallback) {
        fallback.assignRequest(request)
        return true
      }
      return false
    }
    candidates.sort((a, b) => {
      const da = Math.abs(a.currentFloor - request.from)
      const db = Math.abs(b.currentFloor - request.from)
      if (da !== db) return da - db
      if (a.stateName === "CloseDoor" && b.stateName !== "CloseDoor") return -1
      if (b.stateName === "CloseDoor" && a.stateName !== "CloseDoor") return 1
      return a.id - b.id
    })
    candidates[0].assignRequest(request)
    return true
  }

  findBestFallback(request) {
    const movingSameDirection = this.elevators.filter(el => el.isMovingInDirection(request.direction) && el.willPassFloor(request.from))
    if (movingSameDirection.length > 0) {
      movingSameDirection.sort((a, b) => Math.abs(a.currentFloor - request.from) - Math.abs(b.currentFloor - request.from))
      return movingSameDirection[0]
    }
    return null
  }

  pickupPending() {
    if (this.pendingRequests.length === 0) return
    const remaining = []
    for (const req of this.pendingRequests) {
      const assigned = this.assignElevator(req)
      if (!assigned) remaining.push(req)
    }
    this.pendingRequests = remaining
  }

  notifyIdle(elevator) {
    this.pickupPending()
  }

  status() {
    console.log("=== Elevator System Status ===")
    for (const el of this.elevators) {
      console.log(`Elevator ${el.id} | floor ${el.currentFloor} | dir ${el.direction} | state ${el.stateName} | occ ${el.peopleCount}/${el.weight}kg`)
    }
    console.log(`Pending requests ${this.pendingRequests.length}`)
    console.log("==============================")
  }
}

module.exports = ElevatorSystem
