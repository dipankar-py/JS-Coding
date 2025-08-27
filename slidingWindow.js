//code to find the largest sum of 4 consecutive numbers of an array

let arr = [2, 8, 1, 13, 6, 2, 19, 5, 3];

function maxSum4(arr, l) {
  let max = 0;

  for (let i = 0; i <= arr.length - l; i++) {
    let tempSum = 0;
    for (let j = i; j < i + l; j++) {
      tempSum = tempSum + arr[j];
    }
    if (tempSum > max) {
      max = tempSum;
    }
  }
  return max;
}

// console.log(maxSum4(arr, 4));

function maxSumSlidingWindow(arr, l) {
  let max = 0;

  for (let i = 0; i < l; i++) {
    max = max + arr[i];
  }

  let tempSum = max;

  for (let i = l; i < arr.length; i++) {
    tempSum = tempSum + arr[i] - arr[i - l];

    console.log(max, tempSum);

    if (tempSum > max) {
      max = tempSum;
    }
  }

  return max;
}

console.log(maxSumSlidingWindow(arr, 4));
