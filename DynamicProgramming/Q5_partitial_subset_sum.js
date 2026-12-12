/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
  const total = nums.reduce((acc, curr) => acc + curr, 0);
  if (total % 2 !== 0) return false;
  const target = total / 2;
  let dp = Array.from({ length: nums.length }, () =>
    Array(target + 1).fill(-1),
  );
  function helper(index, target) {
    if (index >= nums.length) return false;
    if (target === 0) return true;
    if (dp[index][target] !== -1) {
      return dp[index][target];
    }
    let take = false;
    if (nums[index] <= target) {
      take = helper(index + 1, target - nums[index]);
    }
    let notTake = helper(index + 1, target);
    dp[index][target] = take || notTake;
    return dp[index][target];
  }
  return helper(0, target);
};
