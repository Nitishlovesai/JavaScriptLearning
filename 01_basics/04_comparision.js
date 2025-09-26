// console.log(2>1)
// console.log(2==1)
// console.log(2>=1)
// console.log(2<=1)

// this can be understand easily but in differant datatypes


//console.log("2">1);
//console.log("02">1); //here we get true value bez it convert it into a number means change the datatypes


// console.log(null >0);
// console.log(null ==0);
// console.log(null >=0);  there cant be any pridictiable result
// console.log(null <=0);

console.log(undefined >0);
console.log(undefined <0);
console.log(undefined ==0);
console.log(undefined ===0);
console.log(undefined >=0);
console.log(undefined <=0);


/*
The reason is that an equality check == and comparisons > < >= <= work differently.
Comparisons convert null to a number, treating it as 0.
That's why (3) null >= 0 is true and (1) null > 0 is false
 
*/


// === here it don't convert the datatypes
//it not only check about the value but also check the datatypes

console.log("2" ===2);