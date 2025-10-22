//what is array method 
//In JavaScript, an array method is a built-in function that you can call on an array to manipulate it, access its values, or perform operations.


// //Array methods are predefined functions on arrays that help you:

// Add/remove elements

// Search/filter data

// Transform or sort arrays

// Reduce or manipulate data easily

// what  is foreach ? 
// forEach() is an array method in JavaScript that executes a function once for each array element.

// 3 number badh diye baki gulo naw apple charara bakigulo daw 


const  products = [
  {id:1,name:'iphone',color:'black',price:1200,brand:'apple'},
  {id:2,name:'xiaomi',color:'gold',price:1100,brand:'xiaomi'},
  {id:3,name:'walton',color:'gold',price:900,brand:'walton'},
  {id:4,name:'sony',color:'yellow',price:800,brand:'sony'},
  {id:5,name:'iphone',color:'black',price:1000,brand:'apple'},
];



// for each can not return anything that why we donot declare any variable 
// if consdition is not mathed it return empty arrow 

// products.forEach(product => console.log(product))

// numbers.forEach()


//filter return an array 

// const newproducts =  products.filter(product => product.name !== "iphone")



// const newproducts = products.filter(product => product.id != 4);





// console.log(newproducts)



// const product = products.find(p => p.id ===4); 
// exception if find his condition then it is stop.
// const product = products.find(p => p.color === 'gold'); 

// console.log(product)







