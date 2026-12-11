/**
 * @param {number} n
 * @param {number} k
 * @return {number[][]}
 */
var combine = function(n, k) {
    let res=[];

    const helper=(start,curr)=>{
        if(curr.length===k){
            res.push([...curr]);
            return
        }
        for(let i=start;i<=n;i++){
            curr.push(i);
            helper(i+1,curr);
            curr.pop();
        }

    }
    helper(1,[]);
    return res;
};