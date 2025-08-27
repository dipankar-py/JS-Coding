let str1 = "cinemana";

let str2 = "icemanna";

function checkAnagram(str1, str2) {
  if (str1.length != str2.length) {
    return false;
  }

  let str1Obj = {};

  let str2Obj = {};

  for (let i in str1) {
    if (Object.keys(str1Obj).includes(i)) {
      str1Obj[i] += 1;
    } else {
      str1Obj[i] = 1;
    }
  }

  for (let i in str2) {
    if (Object.keys(str2Obj).includes(i)) {
      str2Obj[i] += 1;
    } else {
      str2Obj[i] = 1;
    }
  }

  for (let i in str1Obj) {
    if (!(Object.keys(str2).includes(i) && str1Obj[i] == str2Obj[i])) {
      return false;
    } else {
      return true;
    }
  }
}

checkAnagram(str1, str2);
