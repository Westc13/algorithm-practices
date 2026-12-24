/**
 * @param {string} s
 * @return {number}
 */
var maxScore = function(s) {
    let maxScore = 0;
    for (let i = 0; i < s.length - 1; i++) {
        let leftZero = 0;
        let rightOne = 0;
        for (let j = 0; j < i + 1; j++) {
            if (s[j] === '0') {
                leftZero++;
            }
        }
        for (let k = i + 1; k < s.length; k++) {
            if (s[k] === '1') {
                rightOne++;
            }
        }
        maxScore = Math.max(maxScore, leftZero + rightOne);
    }
    return maxScore;
};