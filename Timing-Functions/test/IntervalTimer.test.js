import { IntervalTimer } from '../IntervalTimer.js'

describe('IntervalTimer', () => {
  let now
  let dateNowSpy

  beforeEach(() => {
    vi.useFakeTimers()
    now = 1000
    dateNowSpy = vi.spyOn(Date, 'now').mockImplementation(() => now)
  })

  afterEach(() => {
    dateNowSpy.mockRestore()
    vi.useRealTimers()
  })

  it('is a singleton: every construction returns the same instance', () => {
    const first = new IntervalTimer(10, () => {})
    const second = new IntervalTimer(999, () => {})
    expect(second).toBe(first)
    expect(second.interval).toBe(10)
  })

  it('measures elapsed time from timestamps, not timer ids', () => {
    const timer = new IntervalTimer()
    timer.startTimer()
    now += 100
    expect(timer.getElapsedTime()).toBe(100)
    now += 50
    expect(timer.getElapsedTime()).toBe(50)
  })

  it('applies the offset to the elapsed time', () => {
    const timer = new IntervalTimer()
    timer.startTimer()
    now += 120
    expect(timer.getElapsedTime(20)).toBe(100)
  })

  it('getRunTime returns the time since start', () => {
    const timer = new IntervalTimer()
    timer.startTimer()
    now += 300
    expect(timer.getRunTime()).toBe(300)
  })

  it('runs the callback on the configured interval', () => {
    const callBack = vi.fn()
    const timer = new IntervalTimer(10, callBack)
    // the singleton may already exist from a previous test, so set the
    // callback and interval explicitly before starting
    timer.callBack = callBack
    timer.interval = 10
    timer.startTimer()
    vi.advanceTimersByTime(35)
    expect(callBack).toHaveBeenCalledTimes(3)
  })

  it('resetTimer returns the elapsed time and restarts the clock', () => {
    const timer = new IntervalTimer()
    timer.startTimer()
    now += 80
    expect(timer.resetTimer()).toBe(80)
    now += 30
    expect(timer.getElapsedTime()).toBe(30)
    expect(timer.getRunTime()).toBe(30)
  })

  it(
    'starting twice does not leave a stale interval running after reset',
    () => {
      const callBack = vi.fn()
      const timer = new IntervalTimer(10, callBack)
      timer.callBack = callBack
      timer.interval = 10
      timer.startTimer()
      timer.startTimer()
      timer.resetTimer()
      vi.advanceTimersByTime(35)
      expect(callBack).not.toHaveBeenCalled()
    }
  )
})
