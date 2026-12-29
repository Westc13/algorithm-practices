/**
 * @param {string[]} words
 * @param {string} target
 * @param {number} startIndex
 * @return {number}
 */
var closestTarget = function(words, target, startIndex) {
    const targetIndices = [];
    const n = words.length;
    for (let i = 0; i < n; i++) {
        if (words[i] === target) {
            targetIndices.push(i);
        }
    }
    let minDist = Infinity;

    if (targetIndices.length === 0) {
        return -1;
    }
    for (let targetIndex of targetIndices) {
        const leftDist = (startIndex - targetIndex + n) % n;
        const rightDist = (targetIndex - startIndex + n) % n;
        minDist = Math.min(minDist, leftDist, rightDist);
    }
    return minDist;
};