/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
var insert = function (intervals, newInterval) {
    if (intervals.length === 0) return [newInterval];
    let newIntervals = [];
    let i;
    for (i = 0; i < intervals.length; i++) {
        if (intervals[i][0] < newInterval[0])
            newIntervals.push(intervals[i]);
        else {
            newIntervals.push(newInterval);
            newIntervals.push(intervals[i++]);
            break;
        }
    }
    if (i === intervals.length) newIntervals.push(newInterval);
    while (i < intervals.length)
        newIntervals.push(intervals[i++]);

    return mergeIntervals(newIntervals);
};


function mergeIntervals(intervals) {
    let result = [];
    let [start1, end1] = intervals[0];

    for (let i = 1; i < intervals.length; i++) {
        let [start2, end2] = intervals[i];

        if (end1 >= start2) {
            end1 = Math.max(end1, end2);
        } else {
            result.push([start1, end1]);
            start1 = start2;
            end1 = end2;
        }
    }
    result.push([start1, end1]);

    return result;
}