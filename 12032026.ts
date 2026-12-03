// Fibonacci sequence.

function fib(num: number): number {
  if (num < 2) {
    return num;
  }

  let a = 0;
  let b = 1;

  while (--num) {
    const c = a + b;
    a = b;
    b = c;
  }

  return b;
}

console.log(fib(0), 0);
console.log(fib(1), 1);
console.log(fib(3), 2);
console.log(fib(20), 6765);
// https://leetcode.com/problems/fibonacci-number/

// num: number. 0 <= num <= 30.
// Return the fibonacci value at num.
