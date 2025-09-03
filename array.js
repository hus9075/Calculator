let arr = [10, 20, 30, 40, 50];

// iteration methods

arr.forEach((ele, idx, ) => {
  console.log("forEach:", ele);
});


////////////////
arr.map((ele, idx, ) => {
  console.log("map:", ele * 2, idx);
});


////////////////
arr.filter((ele, idx, ) => {
  console.log( "filter:",ele > 25);
});


///////////////
arr.reduce((acc, ele, idx) => {
  console.log("reduce:", acc, ele);
  return acc + ele;
});


/////////////
arr.find((ele,idx) => {
  console.log("find:", ele > 25);

});


//////////////
arr.findIndex((ele, idx, ) => {
  console.log("findIndex:", ele,);
  return ele === 30;
});


////////////////
arr.some((ele, idx, ) => {
  console.log("some:", ele < 25);
});


/////////////
arr.every((ele, idx, ) => {
  console.log("every:", ele > 5);
});


////////////
arr.sort((a, b) => {
  console.log("sort", a, b);
  return a - b;

});


////////////////
let nestflat = [1, [2, [3, 4]]];
console.log("flat:", nestflat.flat(2));
////////////////


arr.flatMap((ele, idx,) => {
  console.log("flatMap:", ele *4 );
});




















// console.log("Original Array:", arr);

// // Mutator Methods
// arr.push(60);                 
// console.log("push:", arr);

// arr.pop();                    
// console.log("pop:", arr);

// arr.shift();                  
// console.log("shift:", arr);

// arr.unshift(5);               
// console.log("unshift:", arr);

// arr.reverse();                
// console.log("reverse:", arr);


// // Accessor Methods
// let newArr = arr.concat([70, 80]);
// console.log("concat:", newArr);

// let sliced = arr.slice(1, 3); 
// console.log("slice:", sliced);
// let spliced = arr.splice(1, 3 ,); 
// console.log("slice:", spliced);

// console.log("indexOf 25:", arr.indexOf(25));
// console.log("lastIndexOf 25:", arr.lastIndexOf(25));

// console.log("includes 40:", arr.includes(40));

// console.log("join:", arr.join(" - "));

// console.log("toString:", arr.toString());

// arr.filter(1,3)
//  console.log(filter)

// arr.forEach((elm,indx)=>{
//     console.log(elm)
// })




