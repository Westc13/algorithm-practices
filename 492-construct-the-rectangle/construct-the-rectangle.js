/**
 * @param {number} area
 * @return {number[]}
 */
var constructRectangle = function(area) {
    let minDiff = Infinity;
    let finalL = 1;
    let finalW = 1;

    for (let L = 1; L <= area; L++) {
        let W = area / L;
        let currDiff = L - W;
        if (L >= W && Number.isInteger(W) && currDiff < minDiff) {
            finalL = L;
            finalW = W;
            minDiff = currDiff;
        } else {
            continue;
        }
    }
    return [finalL, finalW];
};