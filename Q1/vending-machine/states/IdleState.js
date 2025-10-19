const ProcessingState = require("./ProcessingState");

class IdleState {
    constructor(vendingMachine) {
        this.vendingMachine = vendingMachine;
    }

    insertCoin() {
        console.log("Coin inserted. Moving to Processing state...");
        this.vendingMachine.setState(new ProcessingState(this.vendingMachine));
    }

    selectProduct() {
        console.log("Insert a coin first!");
    }

    dispense() {
        console.log("Insert a coin and make a selection first!");
    }
}

module.exports = IdleState;
