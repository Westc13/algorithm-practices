/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) {
    const freq = {};
    for (let l of s) {
        if (freq[l]) {
            freq[l]++;
        } else {
            freq[l] = 1;
        }
    }
    for (let i = 0; i < s.length; i++) {
        if (freq[s[i]] === 1) {
            return i;
        }
    }
    return -1;
};