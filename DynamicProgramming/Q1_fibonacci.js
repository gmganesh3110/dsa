/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function(n) {
    if(n<=1) return n;
    let prev=0;
    let curr=1;
    let count=1;
    while(count<=n){
        let next=prev+curr;
        prev=curr;
        curr=next;
        count++;
    }
    return curr;
};