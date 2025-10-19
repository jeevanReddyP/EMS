const RedState = require("./RedState")

class YellowState {
    constructor(trafficLight) {
        this.trafficLight = trafficLight
    }

    showSignal() {
        console.log("🟡 Yellow Light - Vehicles should slow down!")
    }

    change() {
        console.log("Changing from Yellow → Red...")
        this.trafficLight.setState(new RedState(this.trafficLight))
    }
}

module.exports = YellowState
