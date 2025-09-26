const name = "Nitish"
const repoCount = 21

// console.log(name + repoCount+ "value");
//this type of writing is outdated

//look at the modern way below  like f-string in python
//console.log(`Hii my name is ${name} and my repo count is ${repoCount} `);


const gameName = new String("Nitish-sa")

//console.log(gameName[0]);
//console.log(gameName.__proto__);

console.log(gameName.charAt(2));
console.log(gameName.indexOf("s"));

const newString = gameName.substring(0,5)  //hold only +ive int
console.log(newString);


const anotherString = gameName.slice(-8,4) //hold -ve int also
console.log(anotherString);


const newStringone = "   Nitish    "
console.log(newStringone);
console.log(newStringone.trim());



const url = "https://nitish.com/nitish%20mishra"

console.log(url.replace("%20","-"));


console.log(url.includes("sunder"));

