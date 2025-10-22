// module - 08 
//learn about this w3 school

// console.log(this)

//  const man = {
//   name:'rayhan',
//   // ei ta k bole method function ,object er bitor function likle .
//   action : function(){
//     console.log(this.name);
//   }
//  }

//  man.action()



//  iinscapsulationa 

// class person{
//   // age is private here user can not access this value 
//     #age;
//    constructor(name,age){
//     this.name = name;
//     this.#age = age;
//    }
//    age(){
//     console.log(this.#age);
//    }
// }

// const solim = new person('solim',23)

// solim.age()



// const [a, b] = [1,2,3,4,45,5]; 
// console.log(a+b);

// const nums = [1,2,3,4,5];
// let output = nums.filter(n => n%2);
// console.log(output);

// const {x, y, z} = {x: 1, y1: 2, z: 3};

// console.log(y)  


function min(nums) { return Math.min(nums) }
console.log(min(... [1,3,2 ]));