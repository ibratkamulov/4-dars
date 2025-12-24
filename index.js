
//1-misol function longestPalindromicSubstring(s) {
//   let res = "";

//   function expand(l, r) {
//     while (l >= 0 && r < s.length && s[l] === s[r]) {
//       if (r - l + 1 > res.length) {
//         res = s.slice(l, r + 1);
//       }
//       l--;
//       r++;
//     }
//   }

//   for (let i = 0; i < s.length; i++) {
//     expand(i, i);     
//     expand(i, i + 1); 
//   }

//   return res;
// }

// console.log(longestPalindromicSubstring("babad")); 

//2-misol
function rotateArray(arr, k) {
  k = k % arr.length;
  return arr.slice(k).concat(arr.slice(0, k));
}

console.log(rotateArray([1, 2, 3, 4, 5], 2)); 

//3-misol
// function twoSum(nums, target) {
//   const map = {};

//   for (let i = 0; i < nums.length; i++) {
//     let diff = target - nums[i];
//     if (map[diff] !== undefined) {
//       return [map[diff], i];
//     }
//     map[nums[i]] = i;
//   }
// }

// console.log(twoSum([2, 7, 11, 15], 9)); 

//4-misol
// function isSumEqual(arr, n) {
//   return arr.reduce((a, b) => a + b, 0) === n;
// }

// console.log(isSumEqual([2, 4, 1], 7));
// console.log(isSumEqual([2, 4, 2], 7)); 


//5-misol
// function arrayDifference(a, b) {
//   return [...a.filter(x => !b.includes(x)), ...b.filter(x => !a.includes(x))];
// }

// console.log(arrayDifference([2, 4, 1], [2, 3, 8])); 

//6-misol
// function mostFrequentElement(arr) {
//   const count = {};
//   let max = 0, res;

//   for (let n of arr) {
//     count[n] = (count[n] || 0) + 1;
//     if (count[n] > max) {
//       max = count[n];
//       res = n;
//     }
//   }
//   return res;
// }

// console.log(mostFrequentElement([1,3,1,3,2,1])); 

//7-misol
// function incrementDigits(str) {
//   return str.replace(/\d/g, d => (+d + 1) % 10);
// }

// console.log(incrementDigits("abc123")); 

//8-misol
// function longestIncreasingSubarray(arr) {
//   let max = 1, cur = 1;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > arr[i - 1]) {
//       cur++;
//       max = Math.max(max, cur);
//     } else {
//       cur = 1;
//     }
//   }
//   return max;
// }

// console.log(longestIncreasingSubarray([10,20,30,10,40,50,52,55,6])); 


//9-misol
// function countOccurrences(arr) {
//   return arr.reduce((acc, n) => {
//     acc[n] = (acc[n] || 0) + 1;
//     return acc;
//   }, {});
// }

// console.log(countOccurrences([1,2,2,3,4,4,4,5]));


//10-misol
// function matrixSum(matrix) {
//   return matrix.flat().reduce((a, b) => a + b, 0);
// }

// console.log(matrixSum([[1,2,3],[4,5,6],[7,8,9]])); 