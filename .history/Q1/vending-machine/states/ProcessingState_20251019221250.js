const DispensingState = require("./DispensingState");

class ProcessingState {
    constructor(vendingMachine) {
        this.vendingMachine = vendingMachine;
    }

    insertCoin() {
        console.log("Already processing a request. Please select a product.");
    }

    selectProduct() {
        console.log("Product selected. Moving to Dispensing state...");
        this.vendingMachine.setState(new DispensingState(this.vendingMachine));
    }

    dispense() {
        console.log("Please select a product first!");
    }
}

module.exports = ProcessingState;
