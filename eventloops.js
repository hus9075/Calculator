
console.log("Program Start");

// setTimeout
setTimeout(() => {
  console.log(" setTimeout Runs ");
}, 6000);

//  setInterval 
let counter = 0;
let setit = setInterval(() => {
  counter++;
  console.log(" tick", counter);

  //  clearInterval 
  if (counter == 5) {
    clearInterval(setit);
    console.log("Interval stopped");
  }
}, 1000);

 setImmediate 
setImmediate(() => {
  console.log(" setImmediate Runs");
});

console.log("Program End");
