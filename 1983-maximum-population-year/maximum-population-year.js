/**
 * @param {number[][]} logs
 * @return {number}
 */
var maximumPopulation = function(logs) {
    let maxPopulation = 0;
    let earliestYear = 1950;
    for (let i = 1950; i <= 2050; i++) {
        let count = 0;
        for (let log of logs) {
            if (log[0] <= i && log[1] > i) {
                count++;
                if (count > maxPopulation) {
                    maxPopulation = count;
                    earliestYear = i;
                }
            }
        }
    }
    return earliestYear;
};