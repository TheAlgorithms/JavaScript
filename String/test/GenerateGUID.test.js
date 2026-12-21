import { Guid } from '../GenerateGUID.js'

const uuidV4Regex =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/

describe('GenerateGUID', () => {
  it('generates GUIDs in the RFC4122 version 4 format', () => {
    for (let i = 0; i < 100; i++) {
      expect(Guid()).toMatch(uuidV4Regex)
    }
  })

  it('always uses a valid variant nibble (8, 9, a or b)', () => {
    for (let i = 0; i < 100; i++) {
      const variantChar = Guid().split('-')[3].charAt(0)
      expect(['8', '9', 'a', 'b']).toContain(variantChar)
    }
  })

  it('generates unique GUIDs', () => {
    const guids = new Set()
    for (let i = 0; i < 100; i++) {
      guids.add(Guid())
    }
    expect(guids.size).toBe(100)
  })
})
