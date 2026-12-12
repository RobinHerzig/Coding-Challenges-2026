// Combination sum. (Backtracking)

function combinationSum(candidates: number[], target: number): number[][] {
  const result: number[][] = [];
  candidates.sort((a, b) => a - b);

  function dfs(set: number[], i: number, sum: number): void {
    // Base case
    if (sum === target) {
      result.push([...set]);
      return;
    }

    // Recursive case
    for (let j = i; j < candidates.length; j++) {
      const num = candidates[j];

      if (sum + num > target) {
        break;
      }

      set.push(num);
      dfs(set, j, sum + num);
      set.pop();
    }
  }

  dfs([], 0, 0);
  return result;
}

console.log(combinationSum([2, 3, 6, 7], 7), [[2, 2, 3], [7]]);
console.log(combinationSum([2], 1), []);
// https://leetcode.com/problems/combination-sum/

// candidates: number[]. 1 <= candidates.length <= 30. 2 <= candidates[i] <= 40. All elements are distinct.
// target: number. 1 <= target <= 40.
// Return an array of all unique number combinations that add to the target. Numbers can be used more than once.
