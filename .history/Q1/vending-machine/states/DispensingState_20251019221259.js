const IdleState = require("./IdleState");

class DispensingState {
    constructor(vendingMachine) {
        this.vendingMachine = vendingMachine;
    }

    insertCoin() {
        console.log("Please wait! Dispensing in progress...");
    }

    selectProduct() {
        console.log("Already dispensing...");
    }

    dispense() {
        console.log("Dispensing product... Done!");
        this.vendingMachine.setState(new IdleState(this.vendingMachine));
    }
}

module.exports = DispensingState;
