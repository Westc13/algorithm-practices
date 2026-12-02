/**
 * @param {number[]} stones
 * @return {number}
 */
var lastStoneWeight = function(stones) {
    while (stones.length > 1) {
        stones.sort((a, b) => b - a);
        let first = stones[0];
        let second = stones[1];
        stones.splice(0, 2);
        let diff = first - second;
        if (diff > 0) {
            stones.push(diff);
        }
    }
    return stones.length ? stones[0] : 0;
};