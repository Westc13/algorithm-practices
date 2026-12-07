/**
 * @param {string} current
 * @param {string} correct
 * @return {number}
 */
var convertTime = function(current, correct) {
    const convertMinutes = function(time) {
        const parts = time.split(':');
        const hour = Number(parts[0]);
        const minute = Number(parts[1]);
        const total = hour * 60 + minute;
        return total;
    }
    const currentMinutes = convertMinutes(current);
    const correctMinutes = convertMinutes(correct);
    let diff = correctMinutes - currentMinutes;
    let operations = 0;

    operations += Math.floor(diff / 60);
    diff = diff % 60;

    operations += Math.floor(diff / 15);
    diff = diff % 15;

    operations += Math.floor(diff / 5);
    diff = diff % 5;

    operations += diff;

    return operations;
};