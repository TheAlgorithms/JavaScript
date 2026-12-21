import { Trie } from '../Trie.js'

describe('Trie', () => {
  let trie

  beforeEach(() => {
    trie = new Trie()
  })

  test('insert and contains', () => {
    trie.insert('hello')
    expect(trie.contains('hello')).toBe(true)
    expect(trie.contains('hell')).toBe(false)
    expect(trie.contains('world')).toBe(false)
  })

  test('insert ignores non-string input', () => {
    trie.insert(42)
    trie.insert(null)
    expect(trie.contains('42')).toBe(false)
    expect(trie.findAllWords('')).toEqual([])
  })

  test('findOccurrences counts repeated inserts', () => {
    trie.insert('apple')
    trie.insert('apple')
    trie.insert('apple')
    expect(trie.findOccurrences('apple')).toBe(3)
    expect(trie.findOccurrences('missing')).toBe(0)
  })

  test('findAllWords returns words by prefix', () => {
    trie.insert('cat')
    trie.insert('car')
    trie.insert('dog')
    expect(trie.findAllWords('ca')).toEqual([
      { word: 'cat', count: 1 },
      { word: 'car', count: 1 }
    ])
    expect(trie.findAllWords('zzz')).toEqual([])
  })

  test('remove deletes one occurrence at a time', () => {
    trie.insert('apple')
    trie.insert('apple')
    trie.remove('apple')
    expect(trie.contains('apple')).toBe(true)
    expect(trie.findOccurrences('apple')).toBe(1)
    trie.remove('apple')
    expect(trie.contains('apple')).toBe(false)
    expect(trie.findOccurrences('apple')).toBe(0)
  })

  test('remove prunes nodes that are no longer needed', () => {
    trie.insert('abc')
    trie.remove('abc')
    expect(trie.contains('abc')).toBe(false)
    // the whole branch should be pruned from the root
    expect(trie.findPrefix('a')).toBe(null)
    expect(trie.findPrefix('abc')).toBe(null)
  })

  test('remove keeps nodes that are a prefix of another word', () => {
    trie.insert('abc')
    trie.insert('abcd')
    trie.remove('abc')
    expect(trie.contains('abc')).toBe(false)
    expect(trie.contains('abcd')).toBe(true)
    expect(trie.findPrefix('abc')).not.toBe(null)
  })

  test('remove with a count larger than the occurrences clears the word', () => {
    trie.insert('mud')
    trie.remove('mud', 5)
    expect(trie.contains('mud')).toBe(false)
    expect(trie.findOccurrences('mud')).toBe(0)
  })

  test('remove of a missing word changes nothing', () => {
    trie.insert('stay')
    trie.remove('missing')
    trie.remove('sta')
    expect(trie.contains('stay')).toBe(true)
    expect(trie.findOccurrences('stay')).toBe(1)
  })

  test('empty string is stored on the root', () => {
    trie.insert('')
    expect(trie.contains('')).toBe(true)
    trie.remove('')
    expect(trie.contains('')).toBe(false)
  })
})
