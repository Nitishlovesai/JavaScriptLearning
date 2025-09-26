// const userEmail = "Nitish@drone.ai"
// ouput Got the userEMail Nitish@drone.ai

// const userEmail =""
// output :- Not got the email

const userEmail = []
//  output: -Got the userEMail 


if (userEmail) {
    console.log(`Got the userEMail ${userEmail}`);
    
}
else{
    console.log(`Not got the email`);
    
}

/*
falsy value:-
false , 0 , -0(interview ke liye) , Bigint 0n , ""(emptyString )
null , undefined , NAN


thruthy value
"0" , "false", " " , [] , {}, function(){} emptyFunction
*/

if (userEmail.length === 0) {
    console.log("Array is empty");
    
}

const emptyObj = {}

if(Object.keys(emptyObj).length === 0 ){
    console.log("Object is empty");
    
}

/*
Nullish Coalesing Operater (??) : Null undefined

🔍 What Is the Nullish Coalescing Operator?
The ?? operator returns the right-hand value only if the left-hand value is null or undefined. It’s like a smarter version of the logical OR (||) operator, which returns the right-hand value for any falsy value (like 0, '', false, NaN).


2. API Response Handling
const username = apiResponse.name ?? "Guest";
Ensures a default name only if name is missing—not if it’s an empty string.

*/


let val1;
// val1 = 5 ??10 //output 5

// val1 = null ?? 10
val1 = undefined ?? 20 ??40


console.log(val1);




//terniary Operator

// condition  ? true : false

