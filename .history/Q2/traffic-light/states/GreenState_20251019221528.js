const YellowState = require("./YellowState")

class GreenState {
    constructor(trafficLight) {
        this.trafficLight = trafficLight
    }

    showSignal() {
        console.log("🟢 Green Light - Vehicles can move!")
    }

    change() {
        console.log("Changing from Green → Yellow...")
        this.trafficLight.setState(new YellowState(this.trafficLight))
    }
}

module.exports = GreenState
