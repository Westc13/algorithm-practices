/**
 * @param {number} n
 * @return {boolean}
 */
var isThree = function(n) {
    let count = 0;
    for (let d = 1; d <= n; d++) {
        if (n % d === 0) {
            count++;
        }
    }
    return count === 3;
};