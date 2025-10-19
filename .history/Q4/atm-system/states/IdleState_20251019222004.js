const CardInsertedState = require("./CardInsertedState")

class IdleState {
    constructor(atm) {
        this.atm = atm
    }

    insertCard() {
        console.log("💳 Card inserted. Please enter your PIN.")
        this.atm.setState(new CardInsertedState(this.atm))
    }

    enterPin() {
        console.log("Please insert your card first.")
    }

    withdrawCash() {
        console.log("Insert card and authenticate first.")
    }

    dispenseCash() {
        console.log("No transaction in progress.")
    }
}

module.exports = IdleState
