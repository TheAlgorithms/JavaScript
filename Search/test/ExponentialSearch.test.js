import { binarySearch, exponentialSearch } from '../ExponentialSearch'

test('The Exponential Search of the Array [2, 3, 4, 10, 40, 65, 78, 100] is 6 where the value = 78', () => {
  const arr = [2, 3, 4, 10, 40, 65, 78, 100]
  const value = 78
  const result = exponentialSearch(arr, arr.length, value)
  expect(result).toEqual(6)
})

test('The Exponential Search of the Array [2, 3, 4, 10, 40, 65, 78, 100] is -1 where the value = 178', () => {
  const arr = [2, 3, 4, 10, 40, 65, 78, 100]
  const value = 178
  const result = exponentialSearch(arr, arr.length, value)
  expect(result).toEqual(-1)
})

test('respects the supplied prefix length', () => {
  expect(exponentialSearch([2, 4, 6], 2, 6)).toBe(-1)
  expect(exponentialSearch([2], 0, 2)).toBe(-1)
  expect(exponentialSearch([2, 4, 6], 2, 4)).toBe(1)
})

test('does not probe outside an empty binary search interval', () => {
  expect(binarySearch([2, 4], 2, 1, 0)).toBe(-1)
})
