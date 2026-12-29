import { createGraph, djikstra } from '../Dijkstra.js'

describe('Dijkstra', () => {
  it('computes the shortest distances for the example graph', () => {
    const V = 9
    const E = [
      [0, 1, 4],
      [0, 7, 8],
      [1, 7, 11],
      [1, 2, 8],
      [7, 8, 7],
      [6, 7, 1],
      [2, 8, 2],
      [6, 8, 6],
      [5, 6, 2],
      [2, 5, 4],
      [2, 3, 7],
      [3, 5, 14],
      [3, 4, 9],
      [4, 5, 10]
    ]
    const graph = createGraph(V, E)
    const distances = djikstra(graph, V, 0)
    // each entry is [distance from node 0, parent node]
    expect(distances).toEqual([
      [0, -1],
      [4, 0],
      [12, 1],
      [19, 2],
      [21, 5],
      [11, 6],
      [9, 7],
      [8, 0],
      [14, 2]
    ])
  })

  it('handles shortest paths longer than 10000', () => {
    const V = 3
    const E = [
      [0, 1, 6000],
      [1, 2, 6000],
      [0, 2, 15000]
    ]
    const graph = createGraph(V, E)
    const distances = djikstra(graph, V, 0)
    expect(distances[2][0]).toBe(12000)
  })

  it('reports Infinity for unreachable nodes', () => {
    const V = 4
    const E = [
      [0, 1, 5],
      [1, 2, 5]
    ]
    const graph = createGraph(V, E)
    const distances = djikstra(graph, V, 0)
    expect(distances[2][0]).toBe(10)
    expect(distances[3][0]).toBe(Infinity)
    expect(distances[3][1]).toBe(-1)
  })
})
