/**
 * Morris Inorder Traversal of a Binary Tree
 *
 * Traverses a binary tree in-order (Left -> Root -> Right) in O(n) time
 * and O(1) extra space by creating temporary threads to the inorder predecessor
 * and restoring the tree structure afterward.
 *
 * Reference: https://en.wikipedia.org/wiki/Threaded_binary_tree#Morris_traversal
 */

class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value
    this.left = left
    this.right = right
  }
}

/**
 * Performs Morris Inorder Traversal on a binary tree.
 * @param {TreeNode | null} root - The root node of the binary tree.
 * @returns {Array<*>} The values of the nodes in inorder sequence.
 */
function morrisInorderTraversal(root) {
  const result = []
  let current = root

  while (current !== null) {
    if (current.left === null) {
      result.push(current.value)
      current = current.right
    } else {
      // Find the inorder predecessor of current
      let predecessor = current.left
      while (predecessor.right !== null && predecessor.right !== current) {
        predecessor = predecessor.right
      }

      if (predecessor.right === null) {
        // Create a temporary thread back to current
        predecessor.right = current
        current = current.left
      } else {
        // Thread already exists: restore tree and visit current
        predecessor.right = null
        result.push(current.value)
        current = current.right
      }
    }
  }

  return result
}

export { TreeNode, morrisInorderTraversal }
