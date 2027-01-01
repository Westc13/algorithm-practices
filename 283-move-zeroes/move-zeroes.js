/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {
    let zeroCount = 0;
    for (let i = 0; i < nums.length - zeroCount; i++) {
        if (nums[i] === 0) {
            zeroCount++;
            const temp = nums[i];
            nums.splice(i, 1);
            nums.push(temp);
            i--;
        }
    }
    return nums;
};