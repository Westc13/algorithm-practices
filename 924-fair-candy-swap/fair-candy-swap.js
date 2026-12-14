/**
 * @param {number[]} aliceSizes
 * @param {number[]} bobSizes
 * @return {number[]}
 */
var fairCandySwap = function(aliceSizes, bobSizes) {
    const aliceTotal = aliceSizes.reduce((accu, curr) => accu + curr, 0);
    const bobTotal = bobSizes.reduce((accu, curr) => accu + curr, 0);
    const diff = aliceTotal - bobTotal;
    for (let aliceBox of aliceSizes) {
        if (bobSizes.includes(aliceBox - diff/2)) {
            return [aliceBox, aliceBox - diff/2];
        }
    }
};