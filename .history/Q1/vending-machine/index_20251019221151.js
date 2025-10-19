// index.js
const IdleState = require("./states/IdleState");

class VendingMachine {
  constructor() {
    this.setState(new IdleState(this));
  }

  setState(state) {
    this.state = state;
  }

  insertCoin() {
    this.state.insertCoin();
  }

  selectProduct() {
    this.state.selectProduct();
  }

  dispense() {
    this.state.dispense();
  }
}

// Run demo
const vendingMachine = new VendingMachine();

vendingMachine.insertCoin();     // Idle → Processing
vendingMachine.selectProduct();  // Processing → Dispensing
vendingMachine.dispense();       // Dispensing → Idle
