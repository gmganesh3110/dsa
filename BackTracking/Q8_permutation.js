// Permutations 2

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permuteUnique = function (nums) {
  let res = [];
  function permutation(index) {
    if (index === nums.length - 1) {
      res.push([...nums]);
      return;
    }
    var hash = {};
    for (let j = index; j < nums.length; j++) {
      if (!hash[nums[j]]) {
        hash[nums[j]] = 1;
        [nums[index], nums[j]] = [nums[j], nums[index]];
        permutation(index + 1);
        [nums[index], nums[j]] = [nums[j], nums[index]];
      }
    }
  }
  permutation(0);
  return res;
};

// Time Complexity O(n)
// Space Complexity O(nxn!)
