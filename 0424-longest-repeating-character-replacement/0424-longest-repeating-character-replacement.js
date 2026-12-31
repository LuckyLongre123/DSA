/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
    if (s.length === 1) return 1;

    let result = -Infinity;
    let n = s.length;
    let freq = new Array(26).fill(0);


    let low = 0;
    for (let high = 0; high < n; high++) {
        freq[s.charCodeAt(high) - 65]++;

        let len = high - low + 1;
        let max = maxFeq(freq);
        let diff = len - max;

        while (diff > k) {
            freq[s.charCodeAt(low) - 65]--;
            low++;

            len = high - low + 1;
            max = maxFeq(freq);
            diff = len - max;
        }
        if (len > result) result = len;
    }
    return result;
};

function maxFeq(freq) {
    let max = -Infinity;
    for (let count of freq) {
        if (count > max) max = count;
    }
    console.log(max)
    return max;
}