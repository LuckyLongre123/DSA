/**
 * @param {number[]} nums
 * @return {string[]}
 */
var summaryRanges = function (nums) {
    if (nums.length === 0) return [];

    let result = [];
    let n = nums.length;
    let i = 0;
    let j;

    for (j = 0; j < n - 1; j++) {
        if (nums[j] + 1 !== nums[j + 1]) {
            if (i === j) {
                result.push(`${nums[i]}`);
                i++;
            } else {
                result.push(`${nums[i]}->${nums[j]}`);
                i = j + 1;
            }
        }
    }
    if (j < n) {
        if (i !== j) result.push(`${nums[i]}->${nums[j]}`);
        else result.push(`${nums[i]}`);
    }
    return result;
};