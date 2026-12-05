/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    const ransomLetters = ransomNote.split('');
    const magazineLetters = magazine.split('');
    for (let letter of ransomLetters) {
        if (magazineLetters.includes(letter)) {
            magazineLetters.splice(magazineLetters.indexOf(letter), 1);
        } else {
            return false;
        }
    }
    return true;
};