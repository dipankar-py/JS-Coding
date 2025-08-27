//======================Map, Filter, Reduce =============================

let arr = [1, 2, 3, 4, 5];

// let arrSqrd = arr.map((i)=>{return i*i});

//map-> creates a new array by applying a function to each element of the array

let arrSqrd = arr.map((i) => i * i);

console.log(`Squared array: ${JSON.stringify(arrSqrd)}`);

//filter-> returns a new array with elements satisfying a particular condition

let arrFiltered = arr.filter((i) => i % 2 == 0);

console.log(`Filtered array: ${JSON.stringify(arrFiltered)}`);

//reduce -> returns a single value by performing aggregations over the elements of the array

let arrReduced = arr.reduce((i, a) => {
  return i > a ? i : a;
});

console.log(`MaxVal in arr: ${arrReduced}`);

//=====================================Variable Scopes======================================

function testVar() {
  var x = 20;

  if (true) {
    var x = 10;
  }

  console.log(x);
}

testVar();

function testLet() {
  if (true) {
    var y = 20; // block-scoped

    console.log(y); // ✅ 20
  }

  console.log(y);
}

testLet();

//========================Callbacks========================

function greet(name, callbackfn) {
  callbackfn(name);
}

function greetMorning(name) {
  console.log(`Good Morning, ${name}`);
}

greet("Dip", greetMorning);

function fetchData(cbfn) {
  console.log("Fetching data.....");

  setTimeout(() => {
    cbfn();
  }, 2000);

  console.log("Last statement printed....");
}

function printCB() {
  console.log("Callback function got executed");
}

fetchData(printCB);

//===========================Closures==============================

function outer() {
  let outerVar = "I am defined in outer function";

  function innerFunc() {
    console.log(outerVar);
  }

  return innerFunc;
}

const outerRet = outer();

console.log(outerRet);

outerRet();

//======================Promise=================================

const getData = new Promise((resolve, reject) => {
  let setData = false;

  setTimeout(() => {
    if (setData) {
      resolve("Data Fetched Successsfully");
    } else {
      reject("Error in fetching Data");
    }
  }, 2000);
});

getData
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });

//==============================Async Promise========================

function asyncTask(id) {
  return new Promise((resolve) => {
    const delay = Math.floor(Math.random() * 1000);

    setTimeout(() => {
      resolve(`Task ${id} executed after ${delay} secs`);
    }, delay);
  });
}

const promises = Array.from({ length: 5 }, (_, i) => {
  return asyncTask(i + 1);
});

Promise.all(promises)
  .then((results) => {
    console.log("All tasks completed..");

    results.forEach((result) => console.log(result));
  })
  .catch((err) => {
    console.log(err);
  });
