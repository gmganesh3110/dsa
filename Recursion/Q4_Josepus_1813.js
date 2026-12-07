// 

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findTheWinner = function(n, k) {
    let arr=Array.from({length:n},(_,i)=>i+1);
    function helper(arr,startIndex){
    if(arr.length===1)return arr[0];
    let indexToRemoved=(startIndex+k-1)%arr.length;
    arr.splice(indexToRemoved,1);
    return helper(arr,indexToRemoved)
    }
    return helper(arr,0)
};