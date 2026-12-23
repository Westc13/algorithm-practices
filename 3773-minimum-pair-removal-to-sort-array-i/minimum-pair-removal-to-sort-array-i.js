/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumPairRemoval = function(nums) {
    const checkNonDecr = function(arr) {
        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                return false;
            }
        }
        return true;
    }

    const replacePair = function (arr) {
        let minPairSum = Infinity;
        let leftIdx = 0;
        for (let i = 0; i < arr.length - 1; i++) {
            let currSum = arr[i] + arr[i + 1];
            if (currSum < minPairSum) {
                minPairSum = currSum;
                leftIdx = i;
            }
        }
        arr.splice(leftIdx, 2, minPairSum);
    }

    let operations = 0;
    while (!checkNonDecr(nums)) {
        replacePair(nums);
        operations++;
    }
    return operations;
};