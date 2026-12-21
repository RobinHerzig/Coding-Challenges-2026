// Find number that appears once in array.

function singleNumber(nums: number[]): number {
  let result = 0;

  for (const num of nums) {
    result ^= num;
  }

  return result;
}

console.log(singleNumber([2, 2, 1]), 1);
console.log(singleNumber([4, 1, 2, 1, 2]), 4);
console.log(singleNumber([1]), 1);
// https://leetcode.com/problems/single-number

// nums: number[]. 1 <= nums.length <= 3*10^4. -3*10^4 <= nums[i] <= 3*10^4.
// Return the number that only appears once.
// - O(n) time and O(1) space complexities.
