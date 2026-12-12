/**
 * @param {number[]} cost
 * @return {number}
 */
var minCostClimbingStairs = function (cost) {
  let n = cost.length;
  let dp = Array(n + 1).fill(0);
  dp[0] = 0;
  dp[1] = 0;
  let count = 2;
  for (let i = 2; i <= n; i++) {
    let constToComeFromOneStep = cost[i - 1] + dp[i - 1];
    let constToComeFromTwoStep = cost[i - 2] + dp[i - 2];
    dp[i] = Math.min(constToComeFromOneStep, constToComeFromTwoStep);
  }
  return dp[n];
};
