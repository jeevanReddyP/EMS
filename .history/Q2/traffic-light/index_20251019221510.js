const RedState = require("./states/RedState")

class TrafficLight {
    constructor() {
        this.setState(new RedState(this))
    }

    setState(state) {
        this.state = state
    }

    change() {
        this.state.change()
    }

    showSignal() {
        this.state.showSignal()
    }
}

const trafficLight = new TrafficLight()

trafficLight.showSignal()
trafficLight.change()
trafficLight.showSignal()
trafficLight.change()
trafficLight.showSignal()
trafficLight.change()
trafficLight.showSignal()
