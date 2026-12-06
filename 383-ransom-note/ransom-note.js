/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    /* const ransomLetters = ransomNote.split('');
    const magazineLetters = magazine.split('');
    for (let letter of ransomLetters) {
        if (magazineLetters.includes(letter)) {
            magazineLetters.splice(magazineLetters.indexOf(letter), 1);
        } else {
            return false;
        }
    }
    return true; */
    const magaFreq = {};
    for (let l of magazine) {
        if (magaFreq[l]) {
            magaFreq[l]++;
        } else {
            magaFreq[l] = 1;
        }
    }
    for (let l of ransomNote) {
        if (magaFreq[l]) {
            magaFreq[l]--;
        } else {
            return false;
        }
    }
    return true;
};