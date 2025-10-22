// what is optional chaining ? 


// const person = {
//   name : 'hena',
//   age:30,
//   1:'100',
//   friends:['rohim','korim'],
//   details:{
//     job: 'yes',
//     isMarried: true,
//     status:'not found',
//     father:{
//       name:'islam',
//     }
//   }
// }

// console.log(person.name) 
// console.log(person.details?.status) 
// console.log(person.details.father?.name); 

// optional chaining  
// if it is run the code will crash and show error 
// console.log(person.details.mother.age); 

// now the website do not crash it just show undefined 

// console.log(person.details?.mother?.age)

// bracket notation 

// console.log(person ['name'])

// console.log(person['details']['job'])

// the power of bracket notation 

// console.log(person.'1') 
// code break 

// bracket notaation can access number and difficult property name 

// console.log(person['1']); 




// function min(nums) { return Math.min(nums) }
// console.log(min( [1,3,2 ]));         //NaN

// const [a, b] = [1,2,3,4,45,5]; 
// console.log(a+b);              //3

// what will be the value of y?  undefined 
// const {x, y, z} = {x: 1, y1: 2, z: 3};


// tricky 

// const nums = [1,2,3,4,5];
// let output = nums.filter(n => n%2);
// console.log(output);


