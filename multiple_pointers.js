//write a function called sumZero which accepts sorted array of integers
//Function should find the first pair where the sum is zero
//Return an array that includes both values that sum to zero or undefined if a pair doesn't exist

function sumZero(arr) {
  let l = 0;

  let r = arr.length - 1;

  while (l < r) {
    let sum = arr[l] + arr[r];

    if (sum == 0) {
      return [arr[l], arr[r]];
    } else if (sum < 0) {
      l++;
    } else r--;
  }

  return "No such pair available";
}

console.log(sumZero([-3, -2, -1, 0, 1, 2, 3]));
console.log(sumZero([-4, -2, 0, 1, 2, 3]));
console.log(sumZero([1, 2, 3]));
