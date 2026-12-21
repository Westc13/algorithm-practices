/**
 * @param {number[]} nums
 * @return {number}
 */
var minStartValue = function(nums) {
    for (let startValue = 1; startValue < Infinity; startValue++) {        
        let sum = startValue;
        for (let i = 0; i < nums.length; i++) {
            sum += nums[i];
            if (sum < 1) {
                break;
            }
            if (i === nums.length - 1) {
                return startValue;
            }
        }
    }
    return startValue;
};