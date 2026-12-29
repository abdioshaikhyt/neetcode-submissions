class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let l = 0;
let r = 0;
let count = {};
let best = 0;

while (r < s.length) {
    let max = 0;

    if(count[s[r]] === undefined) {
    count[s[r]] = 1;
    } else {
    count[s[r]]++;
    }
    for(let key in count) {
        if(count[key] > max) {
            max = count[key]
        }
    }
    if(r - l + 1 - max > k) {
        count[s[l]]--;
        l++;
    } 
    best  = Math.max(r-l+1, best);
    r++;
}
return best;
    }
}
