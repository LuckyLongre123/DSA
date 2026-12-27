/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysDivByK = function (nums, k) {
    let sum = 0;
    let result = 0;
    let f = new Map();

    f.set(0, 1);

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];

        let rem = sum % k;
        if (rem < 0) rem += k;
        result += f.get(rem) || 0;

        f.set(rem, (f.get(rem) || 0) + 1);
    }

    return result;
};