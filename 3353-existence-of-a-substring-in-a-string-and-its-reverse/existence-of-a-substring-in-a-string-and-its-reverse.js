/**
 * @param {string} s
 * @return {boolean}
 */
var isSubstringPresent = function(s) {
    const reverseS = s.split('').reverse().join('');
    for (let i = 0; i < s.length - 1; i++) {
        if (reverseS.includes(s[i] + s[i+1])) {
            return true;
        }
    }
    return false;
};