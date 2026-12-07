// K-th Symbol in Grammar

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var kthGrammar = function (n, k) {
  if (n === 1) return 0;
  let length = Math.pow(2, n - 1);
  let half = length / 2;
  if (k <= half) return kthGrammar(n - 1, k);
  return 1 - kthGrammar(n - 1, k - half);
};
// Time Complexity: O(n) - The function makes a recursive call for each level of the grammar, leading to a linear time complexity with respect to n.
//  Space Complexity: O(n) - The space complexity is also O(n) due to the recursive call stack, which can go as deep as n levels in the worst case.

console.log(kthGrammar(1, 1)); // Output: 0
console.log(kthGrammar(2, 1));
// Output: 0
console.log(kthGrammar(2, 2));
// Output: 1
console.log(kthGrammar(3, 1)); // Output: 0
console.log(kthGrammar(3, 2)); // Output: 1