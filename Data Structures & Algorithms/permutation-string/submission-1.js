class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let count_s1 = {};
        let l = 0;
        let r = 0;
        let count_s2 = {};
        for(let i = 0; i < s1.length; i++) {
            if(count_s1[s1[i]] === undefined) {
                count_s1[s1[i]] = 1;
            } else {
                count_s1[s1[i]]++;
            }
        }
        while(r < s2.length) {
            if(count_s2[s2[r]] === undefined) {
                count_s2[s2[r]] = 1;
            } else {
                count_s2[s2[r]]++;
            }
            if(r - l + 1 > s1.length) {
                count_s2[s2[l]]--;
                
                if(count_s2[s2[l]] === 0) {
                    delete count_s2[s2[l]];
                }
                l++;
            }

            if(r - l + 1 === s1.length) {
                 let beEqual = true;
                for(let key in count_s1) {
                    if(count_s1[key] !== count_s2[key]) {
                        beEqual = false;
                    }
                    
                }
                if(beEqual) {
                    return true;
                }
            }

            r++;
        }
        return false;
    }
}
