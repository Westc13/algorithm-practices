/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    /* const freq = {};
    for (const num of nums) {
        if (freq[num]) {
            freq[num]++;
        } else {
            freq[num] = 1;
        }
    }

    if (Object.values(freq).every(val => val === 1)) {
        return false;
    }
    return true; */

    const seen = new Set();
    for (const num of nums) {
        if (seen.has(num)) {
            return true;
        } else {
            seen.add(num);
        }
    }
    return false;
};