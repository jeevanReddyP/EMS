const PauseState = require("./PauseState")
const StopState = require("./StopState")

class PlayState {
  constructor(player) {
    this.player = player
  }

  play() {
    console.log("🎵 Already playing!")
  }

  pause() {
    console.log("⏸️ Pausing playback...")
    this.player.setState(new PauseState(this.player))
  }

  stop() {
    console.log("⏹️ Stopping playback...")
    this.player.setState(new StopState(this.player))
  }
}

module.exports = PlayState
