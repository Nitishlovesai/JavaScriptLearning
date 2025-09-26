//IIFE—Immediately Invoked Function Expression
//Avoid global Pollution 
/*
Back in the early days of JavaScript (pre-ES6), developers faced a big problem: global scope pollution. Every variable declared outside a function would sit on the global object (window in browsers), leading to:
- Naming collisions
- Unintended overwrites
- Hard-to-maintain code

*/


function chai(){
    console.log(`DB connected`)
}
chai();


(function chai1(){
    console.log(`DB connected`);
})();


((naam) => {
    console.log(`DB Connected two  ${naam}`);
    
})("Nitish");

