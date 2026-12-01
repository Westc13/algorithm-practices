/**
 * @param {string[]} words
 * @return {boolean}
 */
var makeEqual = function(words) {
    const letters = words.join('');
    const freq = {};
    for (let letter of letters) {
        if (freq[letter]) {
            freq[letter]++;
        } else {
            freq[letter] = 1;
        }
    }
    if (Object.values(freq).every(count => count % words.length === 0)) {
        return true;
    }
    return false;
};