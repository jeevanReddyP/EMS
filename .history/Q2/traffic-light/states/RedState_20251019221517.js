const GreenState = require("./GreenState")

class RedState {
    constructor(trafficLight) {
        this.trafficLight = trafficLight
    }

    showSignal() {
        console.log("🔴 Red Light - Vehicles must stop!")
    }

    change() {
        console.log("Changing from Red → Green...")
        this.trafficLight.setState(new GreenState(this.trafficLight))
    }
}

module.exports = RedState
