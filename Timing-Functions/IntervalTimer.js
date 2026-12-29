/**
 * @author Nandan V
 * Sunday, 26 July 2020 8:33 AM
 * @description Singleton class that handles the <b>timing of tests</b> and
 *   specs. <br/> The class is singleton as <u>javascript does not support
 *   multiple timer instances<u/>.
 */
class IntervalTimer {
  static instance = null

  /**
   * @description Constructor for Timer.
   * @param interval Sets the interval for running the timer.
   * @param callBack The callback function to be executed.
   * @return {IntervalTimer} If exists, the existing object.
   */
  constructor(interval = 10, callBack = () => {}) {
    if (IntervalTimer.instance == null) {
      this.interval = interval
      this.callBack = callBack
      this.startTime = null
      this.lastCheckedTime = null
      IntervalTimer.instance = this
    } else {
      return IntervalTimer.instance
    }
  }

  /**
   * @description Starts the timer.
   */
  startTimer() {
    this.startTime = Date.now()
    this.lastCheckedTime = this.startTime
    clearInterval(this.timer)
    this.timer = setInterval(this.callBack, this.interval)
  }

  /**
   * @description Resets the timer.
   * @return {number} Elapsed time in milliseconds.
   */
  resetTimer() {
    clearInterval(this.timer)
    this.callBack = () => {}
    const elapsed = this.getElapsedTime()
    this.startTime = Date.now()
    this.lastCheckedTime = this.startTime
    return elapsed
  }

  /**
   * @return {number} Elapsed time in milliseconds since the last check.
   */
  getElapsedTime(offset = 0) {
    const now = Date.now()
    if (this.lastCheckedTime == null) {
      this.lastCheckedTime = now
      return -offset
    }
    this.timeElapsed = now - this.lastCheckedTime
    this.lastCheckedTime = now
    return this.timeElapsed - offset
  }

  /**
   * @return {number} Elapsed time in milliseconds since start.
   */
  getRunTime() {
    if (this.startTime == null) return 0
    return Date.now() - this.startTime
  }
}

/**
 * @author Nandan V
 * Saturday, 01 August 2020 8:33 AM
 * @description Example usage
 */
const ExampleIntervalTimer = function (output = (v) => console.log(v)) {
  /**
   * Create am object with default settings.
   * @type {IntervalTimer} Used to get timing information.
   */
  const timer = new IntervalTimer()
  timer.startTimer()

  // ... Initialization code ...
  // I generally use it for timing tests in Jasmine JS.

  /**
   * Gets the runtime till this point.
   * Can be subtracted from ElapsedTime to offset timing of initialization code.
   */
  const initOffset = timer.getRunTime()

  // ... A test ...
  // The time taken to run the test.
  output(timer.getElapsedTime(initOffset))

  /**
   * Returns the elapsed time and resets the timer to 0.
   */
  output(timer.resetTimer())
}

export { IntervalTimer, ExampleIntervalTimer }
