//accept two array in a function

//return true only if every component in one is available in the other in squared form

let arr1 = [1, 2, 3, 6];

let arr2 = [1, 4, 23, 36];

function compareArray(arr1, arr2) {
  for (let i of arr1) {
    if (!arr2.includes(i * i)) {
      return false;
    }
  }

  return true;
}

compareArray(arr1, arr2);
