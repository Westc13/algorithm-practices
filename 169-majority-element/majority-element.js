/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    const freq = {};
    for (let num of nums) {
        if (freq[num]) {
            freq[num]++;
        } else {
            freq[num] = 1;
        }
    }
    for (const key of Object.keys(freq)) {
        if (freq[key] > nums.length / 2) {
            return Number(key);
        }
    }
};