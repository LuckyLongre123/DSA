/**
 * @param {number[]} nums
 * @return {number}
 */
function pivotIndex(nums) {

    // prefix ds initialize
    let left = 0;
    let sum = nums.reduce((prev, curr) => curr + prev, 0);
    let right = 0;

    if (sum - nums[0] === 0) return 0;

    // treverse the array
    for (let i = 1; i < nums.length; i++) {
        // update prefix
        left += nums[i - 1];
        right = sum - left - nums[i];

        // check condition
        if (left === right) return i;
    }

    return -1;
}