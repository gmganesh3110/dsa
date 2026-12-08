// Problem Statement: Given an array of numbers, write a recursive function to calculate the sum of all the numbers in the array and return the sum raised to the power of the depth of the array. The depth of an array is defined as follows:
// - The depth of a flat array is 1.
// - The depth of a nested array is 1 plus the maximum depth of its elements.

function powerSum(array, power = 1) {
    //write code here
    let sum=0;
    array.forEach((arr)=>{
    if(Array.isArray(arr)){
        sum+=powerSum(arr,power+1)
    }
    else{
        sum+=arr;
    }
    })
    return Math.pow(sum,power);
    
}
console.log(powerSum([1, 2, 3])); // Output: 6
console.log(powerSum([1, [2, 3], 4])); // Output: 100 (sum = 10, depth = 2, 10^2 = 100)


// Time Complexity: O(n) here n is the number of elements in the array including nested arrays
// Space Complexity: O(n) 