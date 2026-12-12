/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function (nums, target) {
  const total = nums.reduce((acc, curr) => acc + curr, 0);
  if (Math.abs(target) > total) {
    return 0;
  }
  if ((total + target) % 2 !== 0) {
    return 0;
  }

  const requiredSum = (target + total) / 2;
  let dp = Array(requiredSum + 1).fill(0);
  dp[0] = 1;
  for (let num of nums) {
    for (let j = requiredSum; j >= num; j--) {
      dp[j] = dp[j] + dp[j - num];
    }
  }
  return dp[requiredSum];
};
