/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function (nums, k) {
    // prefix ds initialize
    let sum = 0;
    let result = 0;
    let map = new Map();
    map.set(0, 1);

    // traverse the array
    for (let i = 0; i < nums.length; i++) {
        // update the prefix sum
        sum += nums[i];

        // condition check and update
        result += map.get(sum - k) || 0;
        map.set(sum, (map.get(sum) || 0) + 1);
    }

    return result;
};