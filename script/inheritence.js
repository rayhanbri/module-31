// what is prototypicla inheritance and chain ? 
//prototype chain ?
//mdoule - 07 
//what is encapculation 

class vehicle{
  constructor(name,price){
    this.name = name;
    this.price = price ;
  }
  move(){
    console.log('ami chola pera korte pari ');
  }
}

class Bus extends vehicle{
  constructor(name,price,seat){
    super(name,price);
    this.seat = seat;
  }
  route(){
    console.log('dhaka to coxs')
  }
}


// const greenline = new Bus('greenline','20',2000)
// console.log(greenline)