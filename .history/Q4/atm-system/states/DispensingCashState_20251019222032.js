const IdleState = require("./IdleState")

class DispensingCashState {
    constructor(atm) {
        this.atm = atm
    }

    insertCard() {
        console.log("Please wait, cash is being dispensed.")
    }

    enterPin() {
        console.log("Please wait, cash is being dispensed.")
    }

    withdrawCash() {
        console.log("Already dispensing cash.")
    }

    dispenseCash() {
        console.log("💸 Dispensing cash... Transaction complete.")
        this.atm.setState(new IdleState(this.atm))
    }
}

module.exports = DispensingCashState
