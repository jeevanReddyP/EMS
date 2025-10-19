class MovingState {
  constructor(elevator) {
    this.elevator = elevator
    this.tickInterval = 600
  }

  changeToMoving() {
    if (this.elevator.movementTimer) return
    this.elevator.movementTimer = setInterval(() => {
      this.elevator.stepOneFloor()
    }, this.tickInterval)
    this.elevator.setState(this)
  }

  changeToOpenDoor() {
    if (this.elevator.movementTimer) {
      clearInterval(this.elevator.movementTimer)
      this.elevator.movementTimer = null
    }
    this.elevator.setState(new (require("./OpenDoorState"))(this.elevator))
    this.elevator.state.onOpen()
  }

  changeToCloseDoor() {
    if (this.elevator.movementTimer) {
      clearInterval(this.elevator.movementTimer)
      this.elevator.movementTimer = null
    }
    this.elevator.setState(new (require("./CloseDoorState"))(this.elevator))
  }
}

module.exports = MovingState
