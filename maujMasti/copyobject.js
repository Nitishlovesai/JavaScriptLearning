const object = {a : 1}
const copyObj = Object.assign({} , object)
console.log(copyObj);




//deep clone means if i change in nexted obj of any obj it does not affect the other object 


const obj1 = {a: "1" , b:{c:"0"}}
const obj2 = structuredClone(obj1)

obj1.a = "3"
obj2.b.c = "30"
console.log(obj1);
console.log(obj2);


