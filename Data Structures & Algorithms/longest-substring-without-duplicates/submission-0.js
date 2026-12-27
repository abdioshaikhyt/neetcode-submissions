class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l = 0;
        let r = 0;
        let bag = new Set();
        let best = 0;

        while(r < s.length) {
            bag.add(s[r]);
                best = Math.max(best, r - l + 1);
                r++;
            while(bag.has(s[r])) {
                bag.delete(s[l]);
                l++;
                
            }
        }
        return best;
    }
}
