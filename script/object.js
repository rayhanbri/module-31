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
// console.log(person.details.status) 
// console.log(person.details.father.name); 

// optional chaining  
// if it is run the code will crash and show error 
// console.log(person.details.mother.age); 

// now the website do not crash it just show undefined 

// console.log(person.details?.mother?.age)

// bracket notation 

// console.log(person ['name'])

// console.log(person['details']['job'])

// the power of bracker notation 

// console.log(person.'1') 
// code break 

// bracket notaation can access number and difficult property name 

// console.log(person['1']); 