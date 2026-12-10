// Subset

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsets = function (nums) {
  let res = [];
  let helper = (nums, i, subset) => {
    if (i === nums.length) {
      res.push(subset.slice());
      return;
    }
    helper(nums, i + 1, subset);
    subset.push(nums[i]);
    helper(nums, i + 1, subset);
    subset.pop();
  };
  helper(nums, 0, []);
  return res;
};
