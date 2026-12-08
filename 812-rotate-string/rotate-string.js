/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
var rotateString = function(s, goal) {
    if (s.length !== goal.length) {
        return false;
    }
    for (let startIdx = 0; startIdx < s.length; startIdx++) {
        if (s[startIdx] === goal[0]) {
            let i;
            for (i = 0; i < goal.length; i++) {
                if (goal[i] !== s[(startIdx + i) % s.length]) {
                    break;
                }
            }
            if (i === goal.length) {
                return true;
            }
        }
    }
    return false;
};