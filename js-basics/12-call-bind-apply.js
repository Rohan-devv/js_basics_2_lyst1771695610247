// call and apply => basic chef (kitchen)
// bind => return a new function


function cookDish(ingredient, style) {
  return `${this.name} prepares ${ingredient} in ${style} style !`;
}
console.log(cookDish());

const sharmaKitchen = { name: "Sharma jis Kitchen" };
const guptaKitchen = { name: "Gupta jis Kitchen" };

console.log(cookDish.call(sharmaKitchen, "Paneer and spices", "Muglai")); // jab func mei bahar ka ref dena hai 

const guptaOrder = ["Chole kulche", "Punjabi Dhaba"];

console.log(cookDish.apply(guptaKitchen, guptaOrder));// jab array pass krna hai  kis func ke parameter mein

const bills = [100, 30, 45, 50];

Math.max.apply(null, bills);
Math.max(...bills);

function reportDelivery(location, status) {
  return `${this.name} at ${location}: ${status}`;
}

const deliveryBoy = { name: "Ranveer" };

console.log("Call: ", reportDelivery.call(deliveryBoy, "Lyari", "Ordered")); // ye turant execute hote hai 
console.log("Apply: ", reportDelivery.apply(deliveryBoy, ["Mars", "Pick up"]));// ye turant execute hote hai
console.log("Bind: ", reportDelivery.bind(deliveryBoy, "Haridwar", "WHAT")); //  ye yaha nhi chalega yah pe ye -->Bind: [Function: bound reportDelivery]

// isko call krna hota hai tab output dega ye 

const bindReport = reportDelivery.bind(deliveryBoy); // yaha bhi ye --> Bind: [Function: bound reportDelivery]
console.log(bindReport("Haridwar", "WHAT"));// yaha pe call kiya hai yaha chlega 
