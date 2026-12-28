/**
 * Find a natural ascending or descending run.
 *
 * @param {Array} array Input array.
 * @param {number} start Run starting index.
 * @return {number} Exclusive end index.
 */
function findRun(array, start) {
  const length = array.length

  if (start >= length - 1) {
    return length
  }

  let end = start + 2

  if (array[start] <= array[start + 1]) {
    while (end < length && array[end - 1] <= array[end]) {
      end++
    }
  } else {
    while (end < length && array[end - 1] > array[end]) {
      end++
    }

    let left = start
    let right = end - 1

    while (left < right) {
      ;[array[left], array[right]] = [array[right], array[left]]
      left++
      right--
    }
  }

  return end
}

/**
 * Extend a run using binary insertion sort.
 *
 * @param {Array} array Input array.
 * @param {number} start Run starting index.
 * @param {number} end Exclusive end index.
 */
function binaryInsertionSort(array, start, end) {
  for (let i = start + 1; i < end; i++) {
    const pivot = array[i]

    let left = start
    let right = i

    while (left < right) {
      const mid = left + Math.floor((right - left) / 2)

      if (pivot < array[mid]) {
        right = mid
      } else {
        left = mid + 1
      }
    }

    for (let j = i; j > left; j--) {
      array[j] = array[j - 1]
    }

    array[left] = pivot
  }
}

/**
 * Calculate the power of the boundary between two runs.
 *
 * @param {number} start First run start.
 * @param {number} middle Second run start.
 * @param {number} end Second run end.
 * @param {number} length Array length.
 * @return {number} Node power.
 */
function nodePower(start, middle, end, length) {
  const denominator = 2 * length

  let leftRemainder = start + middle
  let rightRemainder = middle + end
  let power = 0

  while (true) {
    const leftBit = leftRemainder * 2 >= denominator ? 1 : 0
    const rightBit = rightRemainder * 2 >= denominator ? 1 : 0

    if (leftBit !== rightBit) {
      return power + 1
    }

    leftRemainder = (leftRemainder * 2) % denominator
    rightRemainder = (rightRemainder * 2) % denominator

    power++
  }
}

/**
 * Merge two adjacent sorted runs.
 *
 * @param {Array} array Input array.
 * @param {number} start First run start.
 * @param {number} middle Second run start.
 * @param {number} end Second run end.
 */
function merge(array, start, middle, end) {
  const left = array.slice(start, middle)
  const right = array.slice(middle, end)

  let i = 0
  let j = 0
  let k = start

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      array[k++] = left[i++]
    } else {
      array[k++] = right[j++]
    }
  }

  while (i < left.length) {
    array[k++] = left[i++]
  }

  while (j < right.length) {
    array[k++] = right[j++]
  }
}

/**
 * Sort an array using PowerSort.
 *
 * Reference: https://www.wild-inter.net/publications/munro-wild-2018
 *
 * @param {Array} array Array to sort.
 * @return {Array} Sorted array.
 */
function powerSort(array) {
  const length = array.length
  const MIN_RUN = 32

  if (length < 2) {
    return array
  }

  function getRunEnd(start) {
    let end = findRun(array, start)
    const minRunEnd = Math.min(start + MIN_RUN, length)

    if (end < minRunEnd) {
      binaryInsertionSort(array, start, minRunEnd)
      end = minRunEnd
    }

    return end
  }

  const pendingRuns = []
  const powers = []

  let currentStart = 0
  let currentEnd = getRunEnd(currentStart)

  while (currentEnd < length) {
    const nextStart = currentEnd
    const nextEnd = getRunEnd(nextStart)

    const power = nodePower(currentStart, nextStart, nextEnd, length)

    // Merge when the previous boundary has greater power.
    while (powers.length > 0 && powers[powers.length - 1] > power) {
      powers.pop()

      const leftStart = pendingRuns.pop()

      merge(array, leftStart, currentStart, currentEnd)

      currentStart = leftStart
    }

    pendingRuns.push(currentStart)

    powers.push(power)

    currentStart = nextStart
    currentEnd = nextEnd
  }

  while (pendingRuns.length > 0) {
    const leftStart = pendingRuns.pop()

    merge(array, leftStart, currentStart, currentEnd)

    currentStart = leftStart
  }

  return array
}

export { powerSort }
