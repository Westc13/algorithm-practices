/**
 * @param {number} num
 * @return {number}
 */
var largestInteger = function(num) {
    const oddDigits = [];
    const evenDigits = [];
    const resultDigits = [];
    let oddIndex = 0;
    let evenIndex = 0;
    const digits = String(num).split('');
    for (let digit of digits) {
        if (digit % 2 === 1) {
            oddDigits.push(digit);
        } else {
            evenDigits.push(digit);
        }
    }
    const descOddDigits = oddDigits.sort((a, b) => b - a);
    const descEvenDigits = evenDigits.sort((a, b) => b - a);
    for (let i = 0; i < digits.length; i++) {
        if (digits[i] % 2 === 1) {
            resultDigits.push(descOddDigits[oddIndex]);
            oddIndex++;
        } else {
            resultDigits.push(descEvenDigits[evenIndex]);
            evenIndex++;
        }
    }
    return Number(resultDigits.join(''));
};