import { describe, expect, it } from 'vitest'
import { TreeNode, morrisInorderTraversal } from '../MorrisTraversal'

describe('Morris Inorder Traversal', () => {
  it('should return an empty array for an empty tree', () => {
    expect(morrisInorderTraversal(null)).toEqual([])
  })

  it('should handle a single-node tree', () => {
    const root = new TreeNode(42)
    expect(morrisInorderTraversal(root)).toEqual([42])
  })

  it('should traverse the issue #1806 example tree in inorder sequence', () => {
    const root = new TreeNode(
      7,
      new TreeNode(5, new TreeNode(3), new TreeNode(6, null, new TreeNode(9))),
      new TreeNode(8)
    )
    expect(morrisInorderTraversal(root)).toEqual([3, 5, 6, 9, 7, 8])
  })

  it('should handle a left-skewed tree', () => {
    const root = new TreeNode(3, new TreeNode(2, new TreeNode(1)))
    expect(morrisInorderTraversal(root)).toEqual([1, 2, 3])
  })

  it('should handle a right-skewed tree', () => {
    const root = new TreeNode(1, null, new TreeNode(2, null, new TreeNode(3)))
    expect(morrisInorderTraversal(root)).toEqual([1, 2, 3])
  })

  it('should restore the original tree structure after traversal', () => {
    const left = new TreeNode(1)
    const right = new TreeNode(3)
    const root = new TreeNode(2, left, right)

    morrisInorderTraversal(root)

    expect(left.right).toBeNull()
    expect(root.left).toBe(left)
    expect(root.right).toBe(right)
  })
})
