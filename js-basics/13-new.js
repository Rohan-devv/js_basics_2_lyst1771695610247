function TataCar(chassisNumber, modelName) {
  
  this.chassisNumber = chassisNumber;
  
  this.modelName = modelName;
  this.fuelLevel = 100;
  
}

// almost sabhi ke pass ek prototype hota hai ! ye hota kya hai -- ek obj kya ek obj mei prop add ho sakti hai 

TataCar.prototype.status = function () {
  return `Tata ${this.modelName} #${this.chassisNumber} | Fuel: ${this.fuelLevel}`;
};

const car1 = new TataCar("MH-101", "Nexon"); 
const car2 = new TataCar("DL-202", "Harrier");

console.log(car1.modelName);
console.log(car2.modelName);
console.log(car1.status());
console.log(car2.status());

/*

 1.jese hi new likhte hai ek {} banta hai. 
 2.uske badd is {} ke prototypr ko and function ke prototype link kiya jata hai. 
 3.abb kaam aata hai this ka ab ye jo bhi isko call kar raha hai uske saath bind karta hai.
  mtlb har ek obj ko apna this mil jaata hai mtlb ki un pararmeters ka ref
 4. ab ye btao iss function ne kuch return kiya? nahi to new return bhi krta hai // explicit return krta hai 

*/

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// this is not same as above

// Inko bolte hai factory functions ( ye thode expensive hote hai ) diff ye hai waha  sab define kiye hai yaha return kiya hai 
// yaha new ki jrurat nahi padti par dikhta upar wale ke jesa hi hai 
function createAutoRickshaw(id, route) {
  return {
    id,
    route,
    run() {
      return `Auto ${this.id} running on ${this.route}`;
    },
  };
}

const auto1 = createAutoRickshaw("UP-1", "Lucknow-kanpu");
const auto2 = createAutoRickshaw("UP-2", "Agra-Mathura");

console.log(auto1.run());
console.log(auto2.run());
