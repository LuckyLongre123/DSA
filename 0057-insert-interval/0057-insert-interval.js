/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
var insert = function (intervals, newInterval) {
    if (intervals.length === 0) return [newInterval];

    let newIntervals = [];
    let inserted = false;
    intervals.forEach((el) => {
        if (!inserted && el[0] >= newInterval[0]) {
            newIntervals.push(newInterval);
            inserted = true;
        }
        newIntervals.push(el);
    });
    if (!inserted) newIntervals.push(newInterval);

    return mergeIntervals(newIntervals);
};

function mergeIntervals(intervals) {
    let [start0, end0] = intervals[0];
    let result = [];

    for (let i = 1; i < intervals.length; i++) {
        let [starti, endi] = intervals[i];

        if (end0 >= starti) {
            end0 = Math.max(end0, endi);
        } else {
            result.push([start0, end0]);
            start0 = starti;
            end0 = endi;
        }
    }
    result.push([start0, end0]);

    return result;
}