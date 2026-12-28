// Minimum cost to climb stairs. (Dynamic programming) (Bottom-up)

function minCostClimbingStairs(cost: number[]): number {
  const cache: number[] = [];

  for (let i = 0; i <= cost.length; i++) {
    const cur = cost[i] || 0;
    const one = cache[i - 1] || 0;
    const two = cache[i - 2] || 0;

    cache[i] = cur + Math.min(one, two);
  }

  return cache.at(-1);
}

console.log(minCostClimbingStairs([10, 15, 20]), 15);
console.log(minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]), 6);
// https://leetcode.com/problems/min-cost-climbing-stairs/

// cost: number[]. 2 <= cost.length <= 1000. 0 <= cost[i] <= 999.
// Return the minimum cost to reach the top of the staircase (position above cost.length).
// - Can climb one or two steps per landing.
