//if

const isUserLoggedIn = true

const temperatur = 41
// if(temperatur===41) {
//     console.log("Temp is less than 50");
    
// } else{
//     console.log("Temp is greater the 50");
    
// }
// console.log("Executed hoga hi ");


// if(2 == "2"){
//     console.log("executed");
    
// }

// if(2 === "2"){
//     console.log("executed");   
// }
// else{
//     console.log("not executed");
    
// }


// < ,>, >=, <=, ==, !=, ===(it also check the type of data)
// !==




// const score =200

// if(score<100){
//     const power = "fly"
//     console.log(`User power: ${power}`);
    
// }
// console.log(`User power: ${power}`);



// =======short Hand Notation of if else

const balance = 1000

//writing this way is incorrect in industry un readable
// if(balance>500) console.log("test ") , console.log("test2");


// if (balance<500) {
//     console.log("less then");
    
// } else if (balance<750) {
//     console.log("less then 750");
    
// } else if (balance<900) {
//     console.log("less then 900");
    
// }else{
//     console.log("less then 1200");
    
// }


const userLoggedIn =true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if(userLoggedIn && debitCard && 2 ==3){
    console.log("Allow to but course");
    
}

if(loggedInFromEmail || loggedInFromGoogle){
    console.log("Allow to logged in Account ");
    
}

/*
Conditional rendering means displaying different UI elements or content based on certain conditions—like user authentication status, data availability, or system state

In react Or vanilla js is used 
if user is logged in and it has the tokens then show them logout button or else show them loggedin button
*/
