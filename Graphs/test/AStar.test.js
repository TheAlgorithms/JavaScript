import { aStar } from '../AStar'

describe('AStar', () => {
  const graph = {
    S: [
      ['A', 3],
      ['B', 1],
      ['C', 5]
    ],
    A: [
      ['G1', 10],
      ['E', 7]
    ],
    B: [
      ['C', 2],
      ['F', 2]
    ],
    C: [['G3', 11]],
    D: [
      ['S', 6],
      ['B', 4],
      ['G2', 5]
    ],
    E: [['G1', 2]],
    F: [['D', 1]],
    G1: [],
    G2: [],
    G3: [['F', 0]]
  }

  const heuristic = {
    S: 8,
    A: 9,
    B: 1,
    C: 3,
    D: 4,
    E: 1,
    F: 5,
    G1: 0,
    G2: 0,
    G3: 0
  }

  it('should find the shortest path to the nearest goal', () => {
    expect(aStar(graph, 'S', new Set(['G1', 'G2', 'G3']), heuristic)).toEqual([
      'S',
      'B',
      'F',
      'D',
      'G2'
    ])
  })

  it('should accept goals as an array', () => {
    expect(aStar(graph, 'S', ['G1', 'G2', 'G3'], heuristic)).toEqual([
      'S',
      'B',
      'F',
      'D',
      'G2'
    ])
  })

  it('should accept a single goal string', () => {
    expect(aStar(graph, 'S', 'G2', heuristic)).toEqual([
      'S',
      'B',
      'F',
      'D',
      'G2'
    ])
  })

  it('should return null when no path exists', () => {
    const isolatedGraph = { S: [], G1: [] }
    const isolatedHeuristic = { S: 1, G1: 0 }
    expect(
      aStar(isolatedGraph, 'S', new Set(['G1']), isolatedHeuristic)
    ).toBeNull()
  })

  it('should throw RangeError for unknown start node', () => {
    expect(() => aStar(graph, 'X', new Set(['G1']), heuristic)).toThrow(
      RangeError
    )
  })

  it('should throw RangeError when heuristic is missing for start node', () => {
    expect(() => aStar({ S: [] }, 'S', 'S', {})).toThrow(RangeError)
  })

  it('should throw RangeError when heuristic is missing for a neighbor node', () => {
    expect(() => aStar({ S: [['A', 1]], A: [] }, 'S', 'A', { S: 0 })).toThrow(
      RangeError
    )
  })

  it('should handle a prototype-named goal node', () => {
    expect(
      aStar({ S: [['constructor', 1]], constructor: [] }, 'S', 'constructor', {
        S: 0,
        constructor: 0
      })
    ).toEqual(['S', 'constructor'])
  })

  it('should handle a prototype-named node in the middle of the path', () => {
    expect(
      aStar({ S: [['toString', 1]], toString: [['G', 1]], G: [] }, 'S', 'G', {
        S: 2,
        toString: 1,
        G: 0
      })
    ).toEqual(['S', 'toString', 'G'])
  })

  it('should handle a prototype-named start node', () => {
    expect(
      aStar({ constructor: [['G', 1]], G: [] }, 'constructor', 'G', {
        constructor: 1,
        G: 0
      })
    ).toEqual(['constructor', 'G'])
  })

  it('should throw RangeError for unknown prototype-named start node', () => {
    expect(() => aStar(graph, 'constructor', 'G1', heuristic)).toThrow(
      RangeError
    )
  })

  it('should throw RangeError for missing heuristic on a prototype-named start node', () => {
    expect(() =>
      aStar({ constructor: [['G', 1]], G: [] }, 'constructor', 'G', { G: 0 })
    ).toThrow(RangeError)
  })

  it('should throw RangeError for missing heuristic on a prototype-named neighbor node', () => {
    expect(() =>
      aStar(
        { S: [['hasOwnProperty', 1]], hasOwnProperty: [] },
        'S',
        'hasOwnProperty',
        {
          S: 0
        }
      )
    ).toThrow(RangeError)
  })

  it('should ignore inherited graph properties when a neighbor is missing from graph', () => {
    expect(
      aStar({ S: [['toString', 1]], G: [] }, 'S', 'G', {
        S: 1,
        toString: 1,
        G: 0
      })
    ).toBeNull()
  })
})
