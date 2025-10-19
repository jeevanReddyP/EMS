const DispensingCashState = require("./DispensingCashState")

class AuthenticatedState {
    constructor(atm) {
        this.atm = atm
    }

    insertCard() {
        console.log("Transaction in progress.")
    }

    enterPin() {
        console.log("Already authenticated.")
    }

    withdrawCash(amount) {
        console.log(`💰 Withdrawing ₹${amount}...`)
        this.atm.setState(new DispensingCashState(this.atm))
    }

    dispenseCash() {
        console.log("Please initiate withdrawal first.")
    }
}

module.exports = AuthenticatedState
