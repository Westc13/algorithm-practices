/**
 * @param {number[]} nums
 * @return {number}
 */
var arraySign = function(nums) {
    let x = 1;
    for (const num of nums) {
        x *= num;
    }

    if (x > 0) {
        return 1;
    } else if (x < 0) {
        return -1;
    } else {
        return 0;
    }
};