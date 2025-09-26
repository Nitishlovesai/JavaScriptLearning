const a = new Number("123"); // a === 123 is false
const b = Number("123"); // b === 123 is true
const c = Number(123);
console.log(a instanceof Number);// is true
console.log(b instanceof Number); // is false
console.log(c instanceof Number);
console.log(typeof a); // "object"
console.log(typeof b); // "number"
console.log(typeof c);
