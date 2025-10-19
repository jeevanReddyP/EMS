class OpenDoorState {
  constructor(elevator) {
    this.elevator = elevator
    this.doorTimer = null
  }

  onOpen() {
    console.log(`Elevator ${this.elevator.id} doors open at floor ${this.elevator.currentFloor}`)
    const queuedRequests = []
    if (this.elevator.system) {
      for (const req of this.elevator.system.pendingRequests) {
        if (req.from === this.elevator.currentFloor) queuedRequests.push(req)
      }
    }
    if (queuedRequests.length > 0) {
      for (const q of queuedRequests) {
        const ok = this.elevator.boardPassengers(q.passengerInfo)
        if (ok) {
          this.elevator.system.pendingRequests = this.elevator.system.pendingRequests.filter(r => r !== q)
          if (!this.elevator.targetFloors.includes(q.to)) this.elevator.targetFloors.push(q.to)
        } else {
          console.log(`Passenger(s) at floor ${q.from} cannot board elevator ${this.elevator.id} due to capacity`)
        }
      }
    }
    this.doorTimer = setTimeout(() => this.closeDoor(), 1200)
  }

  changeToOpenDoor() {
    if (this.doorTimer) {
      clearTimeout(this.doorTimer)
      this.doorTimer = null
    }
    this.onOpen()
  }

  closeDoor() {
    console.log(`Elevator ${this.elevator.id} doors closing at floor ${this.elevator.currentFloor}`)
    this.elevator.setState(new (require("./CloseDoorState"))(this.elevator))
    this.elevator.state.onClose()
  }

  changeToCloseDoor() {
    if (this.doorTimer) {
      clearTimeout(this.doorTimer)
      this.doorTimer = null
    }
    this.closeDoor()
  }

  changeToMoving() {
    console.log("Cannot start moving while doors open")
  }
}

module.exports = OpenDoorState
