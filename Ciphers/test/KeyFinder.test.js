import { keyFinder } from '../KeyFinder'

describe('Testing the keyFinder function', () => {
  it('finds the key of a Caesar-encrypted string', () => {
    // 'The quick brown fox jumps over the lazy dog' encrypted with a
    // Caesar shift of -3, so keyFinder must try a shift of 3 to read it
    expect(keyFinder('Qeb nrfzh yoltk clu grjmp lsbo qeb ixwv ald')).toBe(3)
  })

  it('returns -1 when no key produces a known word', () => {
    expect(keyFinder('test')).toBe(-1)
    expect(keyFinder('xyz qqq')).toBe(-1)
  })

  it('does not throw on digits that overflow the digit range', () => {
    // shifting '9' by any key reaches the digit wrap-around branch,
    // which used to touch the DOM and throw a ReferenceError in Node
    expect(() => keyFinder('Test 999')).not.toThrow()
    expect(() => keyFinder('Wkh 999 qxpehu')).not.toThrow()
  })
})
