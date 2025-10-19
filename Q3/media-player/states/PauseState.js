const PlayState = require("./PlayState")
const StopState = require("./StopState")

class PauseState {
  constructor(player) {
    this.player = player
  }

  play() {
    console.log("▶️ Resuming playback...")
    this.player.setState(new PlayState(this.player))
  }

  pause() {
    console.log("⏸️ Already paused!")
  }

  stop() {
    console.log("⏹️ Stopping from paused state...")
    this.player.setState(new StopState(this.player))
  }
}

module.exports = PauseState
