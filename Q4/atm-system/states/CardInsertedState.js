const AuthenticatedState = require("./AuthenticatedState")

class CardInsertedState {
    constructor(atm) {
        this.atm = atm
    }

    insertCard() {
        console.log("Card already inserted.")
    }

    enterPin(correct) {
        if (correct) {
            console.log("✅ PIN verified successfully.")
            this.atm.setState(new AuthenticatedState(this.atm))
        } else {
            console.log("❌ Incorrect PIN. Ejecting card...")
            this.atm.setState(new (require("./IdleState"))(this.atm))
        }
    }

    withdrawCash() {
        console.log("Please enter your PIN first.")
    }

    dispenseCash() {
        console.log("Cannot dispense before authentication.")
    }
}

module.exports = CardInsertedState
