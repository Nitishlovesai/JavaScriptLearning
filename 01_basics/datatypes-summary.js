//kis tarah se data  ko memory me RAKHA jata hai aur excess kiya jata hai us basis par 2 tarike me divide kiya gaya hai [ 1 Premitive and 2 Non premitive]
//1  Primitive
// 7 types : string, Number , boolean, null, undefined ,symbol ,bigInt


const scroe = 100
const scroeValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;  //ye undefined hi haii

const Id = Symbol("123")
const anotherId = Symbol("123")

//console.log(Id ===anotherId);



// javascript me language ko defined nhi karte hai 
//JavaScript: A scripting language used for web development that uses dynamic typing to offer greater flexibility in handling data.

//2 Referance Type (Non primitive)

//Array , Object ,Function






const heros = ["Ironman","CA", "Spider Man"]  //kind of Array


// let myObj ={
//     name: "Nitsh",
//     age = 20,
// }


//let's see how to defined function

const myFunction = function(){
   console.log("Hello World");
}

/*
Return type of variables in JavaScript
1) Primitive Datatypes
       Number => number
       String  => string
       Boolean  => boolean
       null  => object
       undefined  =>  undefined
       Symbol  =>  symbol
       BigInt  =>  bigint

2) Non-primitive Datatypes
       Arrays  =>  object
       Function  =>  object function
       Object  =>  object


*/


// -----------------------------------------------



//2 types of memory stack and heap memory

//stack(box by box) (primitive ) it gives the copy value , Heap (Non - primitive)(one box) it gives the original value

let myYoutubeName = "nitishmishradotcom"

let anotherName = myYoutubeName

anotherName = "Chaiaurcode"


console.log(myYoutubeName);
console.log(anotherName);

let userOne ={
    email : "nitish@google.com",
    upi : "nitish@ybl"

}

let userTwo = userOne
userTwo.email ="nitihsrnaga@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);