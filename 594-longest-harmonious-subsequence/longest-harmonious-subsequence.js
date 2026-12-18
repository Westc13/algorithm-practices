/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function(nums) {
    const freq = {};
    for (let num of nums) {
        if (freq[num]) {
            freq[num]++;
        } else {
            freq[num] = 1;
        }
    }

    let longest = 0;
    for (let key of Object.keys(freq)) {
        let current = 0;
        if (freq[Number(key) + 1]) {
            current = freq[key] + freq[Number(key) + 1];
            longest = Math.max(longest, current);
        }
    }
    return longest;
};