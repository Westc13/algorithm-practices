/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function(nums) {
    /* const freq = {};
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
    return longest; */

    const seen = new Set();

    let longest = 0;

    for (let i = 0; i < nums.length; i++) {
        let countSame = 0;
        let countNext = 0;

        for (let j = 0; j < nums.length; j++) {
            if (nums[j] === nums[i]) {
                countSame++;
            } else if (nums[j] === nums[i] + 1) {
                countNext++;
            }
        }

        if (countNext > 0) {
            let current = countSame + countNext;
            longest = Math.max(longest, current);
        }
    }

    return longest;
};