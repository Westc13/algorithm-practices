/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function(nums) {
    /* const answer = [];
    const n = nums.length;
    for (let i = 1; i <= n; i++) {
        if (!nums.includes(i)) {
            answer.push(i);
        }
    }
    return answer; */

    const result = [];
    const seen = new Set(nums);
    for (let i = 1; i <= nums.length; i++) {
        if (!seen.has(i)) {
            result.push(i);
        }
    }
    return result;
};