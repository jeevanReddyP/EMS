class CloseDoorState {
  constructor(elevator) {
    this.elevator = elevator
  }

  onClose() {
    if (this.elevator.targetFloors.length === 0) {
      if (this.elevator.system) this.elevator.system.notifyIdle(this.elevator)
      return
    }
    const next = this.elevator.targetFloors[0]
    if (next > this.elevator.currentFloor) this.elevator.direction = "up"
    else if (next < this.elevator.currentFloor) this.elevator.direction = "down"
    else this.elevator.direction = "idle"
    const moving = new (require("./MovingState"))(this.elevator)
    moving.changeToMoving()
  }

  changeToOpenDoor() {
    this.elevator.setState(new (require("./OpenDoorState"))(this.elevator))
    this.elevator.state.onOpen()
  }

  changeToMoving() {
    const moving = new (require("./MovingState"))(this.elevator)
    moving.changeToMoving()
  }

  onClose() {
    this.onClose()
  }
}

module.exports = CloseDoorState
