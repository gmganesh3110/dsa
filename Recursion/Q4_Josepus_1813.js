//

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findTheWinner = function (n, k) {
  let arr = Array.from({ length: n }, (_, i) => i + 1);
  function helper(arr, startIndex) {
    if (arr.length === 1) return arr[0];
    let indexToRemoved = (startIndex + k - 1) % arr.length;
    arr.splice(indexToRemoved, 1);
    return helper(arr, indexToRemoved);
  }
  return helper(arr, 0);
};

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findTheWinner = function (n, k) {
  function joseph(n) {
    if (n === 1) return 0;
    return (joseph(n - 1) + k) % n;
  }
  return joseph(n) + 1;
};

var findTheWinner = function (n, k) {
  let winner = 0;
  for (let i = 2; i <= n; i++) {
    winner = (winner + k) % i;
  }
  return winner + 1;
};
