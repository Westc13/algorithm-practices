/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function(nums) {
    let maxDist = 0;
    let currDist = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === 1) {
            currDist++;
            maxDist = Math.max(currDist, maxDist);
        } else {
            currDist = 0;
        }
    }
    return maxDist;
};