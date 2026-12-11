/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum2 = function(candidates, target) {
    let res=[];
    candidates.sort((a,b)=>a-b);
    const backTrack=(index,curr,currSum)=>{
        if(currSum===target){
            res.push([...curr]);
            return;
        }
        if(currSum>target){
            return;
        }
        let hash={};
        for(let j=index;j<candidates.length;j++){
            if(!hash[candidates[j]]){
                hash[candidates[j]]=true;
                curr.push(candidates[j]);
                backTrack(j+1,curr,currSum+candidates[j]);
                curr.pop();
            }
        }
    }
    backTrack(0,[],0);
    return res;
};