/**
 * @param {string} arriveAlice
 * @param {string} leaveAlice
 * @param {string} arriveBob
 * @param {string} leaveBob
 * @return {number}
 */
var countDaysTogether = function(arriveAlice, leaveAlice, arriveBob, leaveBob) {
    const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    const dateInYear = function (s) {
        const month = Number(s.split('-')[0]);
        const date = Number(s.split('-')[1]);
        let total = 0;
        for (let i = 0; i < month - 1; i++) {
            total += monthDays[i];
        }
        return total += date;
    }
    const aliceArriveDay = dateInYear(arriveAlice);
    const bobArriveDay = dateInYear(arriveBob);
    const aliceLeaveDay = dateInYear(leaveAlice);
    const bobLeaveDay = dateInYear(leaveBob);

    const overlapStart = Math.max(aliceArriveDay, bobArriveDay);
    const overlapEnd = Math.min(aliceLeaveDay, bobLeaveDay);

    if (overlapStart > overlapEnd) {
        return 0;
    }
    return overlapEnd - overlapStart + 1;
};