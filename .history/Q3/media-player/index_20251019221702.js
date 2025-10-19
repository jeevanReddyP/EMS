const StopState = require("./states/StopState")

class MediaPlayer {
  constructor() {
    this.setState(new StopState(this))
  }

  setState(state) {
    this.state = state
  }

  play() {
    this.state.play()
  }

  pause() {
    this.state.pause()
  }

  stop() {
    this.state.stop()
  }
}

const player = new MediaPlayer()

player.play()
player.pause()
player.play()
player.stop()
player.pause()
player.play()
