let inputStr = "MADAM";

function isPallindrome(inpStr) {
  let strLen = inpStr.length;

  let mid = Math.floor(strLen / 2);

  for (let i = 0; i <= mid; i++) {
    if (inpStr[i] != inpStr[strLen - i - 1]) {
      return false;
    }
  }

  return true;
}

console.log(isPallindrome(inputStr));

//inputStr.split('').reverse().join('')
