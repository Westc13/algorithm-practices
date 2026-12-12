/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumDifference = function(nums, k) {
    let minDiff = Infinity;
    const sortedNums = nums.sort((a, b) => b - a);
    for (let i = 0; i < sortedNums.length - k + 1; i++) {
        minDiff = Math.min(minDiff, (sortedNums[i] - sortedNums[i + k - 1]));
    }
    return minDiff;
};