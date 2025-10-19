const IdleState = require("./states/IdleState")

class ATM {
    constructor() {
        this.setState(new IdleState(this))
    }

    setState(state) {
        this.state = state
    }

    insertCard() {
        this.state.insertCard()
    }

    enterPin(correct) {
        this.state.enterPin(correct)
    }

    withdrawCash(amount) {
        this.state.withdrawCash(amount)
    }

    dispenseCash() {
        this.state.dispenseCash()
    }
}

const atm = new ATM()

atm.insertCard()
atm.enterPin(true)
atm.withdrawCash(5000)
atm.dispenseCash()
