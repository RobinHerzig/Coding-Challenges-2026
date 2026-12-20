// Arrange substrings into all possible palindromes. (Backtracking)

function partition(str: string): string[][] {
  const result: string[][] = [];

  // Backtracking
  function dfs(set: string[], i: number): void {
    // Base case
    if (i === str.length) {
      result.push([...set]);
      return;
    }

    // Recursive case
    for (let j = i + 1; j <= str.length; j++) {
      const substr = str.slice(i, j);

      const isPalindrome = checkPalindrome(substr);

      if (isPalindrome) {
        set.push(substr);
        dfs(set, j);
        set.pop();
      }
    }
  }

  function checkPalindrome(str: string): boolean {
    let a = 0;
    let b = str.length - 1;

    while (a < b) {
      if (str[a] !== str[b]) {
        return false;
      }

      a++;
      b--;
    }

    return true;
  }

  dfs([], 0);
  return result;
}

console.log(partition("aab"), [["a", "a", "b"], ["aa", "b"]]);
console.log(partition("a"), [["a"]]);
console.log(partition("abbab"), [["a", "b", "b", "a", "b"], ["a", "b", "bab"], ["a", "bb", "a", "b"], ["abba", "b"]]);
// https://leetcode.com/problems/palindrome-partitioning/

// str: string. 1 <= str.length <= 16. Lowercase English letters.
// Return an array of strings such that every substring is a palindrome. Include every combination.
