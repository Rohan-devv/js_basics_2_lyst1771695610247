console.log(this); // Que pucho konse environment hai node mein {} return karta hai browser mein window object  

function ranveerOnGlobalStage() {
  return typeof this; // object
}

console.log(ranveerOnGlobalStage());

function ranveerWithNoScript() {
  return this; // "use strict" mein undefined and without this Node ka global object
}
console.log(ranveerWithNoScript());


// Har obj ka ek this hota hai 
const bollywoodFilm = {
  name: "Bajirao Mastani",
  lead: "Ranveer",

  introduce() {
    return `${this.lead} performs in ${this.name}`;
  },
};
const bollywoodFilm2 = {
  name: "Dhurandhar",
  lead: "Ranveer",

  introduce() {
    return `${this.lead} performs in ${this.name}`;
  },
};

console.log(bollywoodFilm.introduce());
console.log(bollywoodFilm2.introduce());

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

const filmDirector = {
  name: "Sanjay Leela Bhansali",
  cast: ["Ranveer", "Deepika", "Priyanka"],

  announceCast() {                                       // iske andar this koi dikkat nahi krega perfectly chalega 
    this.cast.forEach((actor) => {
      console.log(`${this.name} introduces ${actor}`);
    });
  },
};

filmDirector.announceCast();

// Arrow function ka rule yaad hai?
// 👉 Apna this nahi banata
// 👉 Outer wala this use karta hai

// Outer ka this = filmDirector

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

const filmSet = {
  crew: "Spot boys",
  prepareProps() {
    console.log(`Outer this.crew: ${this.crew}`); // this ke pass access hoga 

    function arrangeChairs() {
      console.log(`Inner this.crew: ${this.crew}`); // this ke pass yaha access nahi hoga - undefined
    }
    arrangeChairs();

    const arrangeLights = () => {
      console.log(`Arrow this.crew: ${this.crew}`);// ajib behaviour hai par yaha access hoga 
    };
    arrangeLights();
  },
};

filmSet.prepareProps();  // Outer this.crew: Spot boys
                         // Inner this.crew: undefined
                         // Arrow this.crew: Spot boys
// Normal function → this call ke time decide hota hai
// Arrow function → this likhne ki jagah (creation time) decide hota hai


//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// Detached Methods


const actor = {
  name: "Ranveer",
  bow() {
    return `${this.name} takes a bow`;
  },
};
console.log(actor.bow());  // Ranveer takes a bow
const detachedBow = actor.bow;

console.log(detachedBow());

/*
Ab method detached ho gaya.
Normal function call ho raha hai.

👉 this === global

global.name exist nahi karta → undefined
*/


/*

const actor = {
  name: "Ranveer",
  bow: () => {
    return `${this.name} takes a bow`;
  },
};

console.log(actor.bow()); // undefined takes a bow

*/

  const myfunctionOne = function () {
    console.log(this);  // (Node ka global object print hoga)
  };

const myfunctionTwo = () => {
  console.log(this); // {}
};

myfunctionOne();
myfunctionTwo();
