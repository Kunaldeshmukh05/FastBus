//two sum
//return a two number form array which sum equla to key

const arr = [1,2,3,5,6,7,8,9]

const key = 7;

// for(let i=0;i<array.length;i++){
//     for(j=i+1;j<array.length;j++){
//         if(array[i]+array[j] == key){
//             console.log(array[i],array[j])
//         }
//     }
// }

//missing umber form an array

for(let i=0;i<arr.length;i++){
    if(arr[i+1]-arr[i] != 1){
        console.log('missing no is:',arr[i]+1)
    }
}

//binary search
//mid = start + end /2

const target = 5;

let low = 0;
let high = arr.length - 1;

while (low <= high) {
    // 1. Calculate mid INSIDE the loop with proper parentheses
    // Math.floor handles odd numbers so you don't get decimals
    const mid = Math.floor(low + (high - low) / 2); 

    if (arr[mid] === target) {
        console.log(`Found target ${target} at index:`, mid);
        return mid; 
    } 
    else if (arr[mid] > target) {
        // Target is smaller, look in the left/lower half
        high = mid - 1;
    } 
    else {
        // Target is larger, look in the right/upper half
        low = mid + 1;
    }
}

console.log("Target not found");
return -1;

