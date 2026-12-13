/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAscendingSum = function(nums) {
    let maxSum = nums[0];
    let currSum = nums[0];
    for (let i = 0; i < nums.length - 1; i++) {
        if (nums[i] < nums[i + 1]) {
            currSum += nums[i + 1];
        } else {
            /* maxSum = Math.max(currSum, maxSum) */;
            currSum = nums[i + 1];
        }
        maxSum = Math.max(currSum, maxSum);
    }
    return maxSum;
};