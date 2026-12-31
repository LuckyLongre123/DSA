/**
 * @param {number[][]} firstList
 * @param {number[][]} secondList
 * @return {number[][]}
 */
var intervalIntersection = function (firstList, secondList) {
    if (firstList.length === 0 || secondList.length === 0) return [];

    let result = [];
    let n = firstList.length;
    let m = secondList.length;
    let i = 0;
    let j = 0;

    while (i < n && j < m) {
        let [start_i, end_i] = firstList[i];
        let [start_j, end_j] = secondList[j];

        if (start_i <= start_j) {
            if (end_i >= start_j) {
                let s = Math.max(start_i, start_j);
                let e = Math.min(end_i, end_j);
                result.push([s, e]);
            }
        } else {
            if (end_j >= start_i) {
                let s = Math.max(start_i, start_j);
                let e = Math.min(end_i, end_j);
                result.push([s, e]);
            }
        }

        if (end_i <= end_j) i++;
        else j++;
    }

    return result;
};