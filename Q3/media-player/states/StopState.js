const PlayState = require("./PlayState")

class StopState {
  constructor(player) {
    this.player = player
  }

  play() {
    console.log("▶️ Starting playback from beginning...")
    this.player.setState(new PlayState(this.player))
  }

  pause() {
    console.log("⏸️ Cannot pause, media is stopped!")
  }

  stop() {
    console.log("⏹️ Already stopped!")
  }
}

module.exports = StopState
