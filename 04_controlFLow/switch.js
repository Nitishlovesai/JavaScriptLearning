/*
The switch statement is a control flow structure that evaluates an expression and executes code based on matching case values. It's cleaner than writing multiple if...else if blocks when you're checking the same variable against many values.

switch (inputType) {
  case 'email':
    validateEmail(inputValue);
    break;
  case 'password':
    validatePassword(inputValue);
    break;
  case 'phone':
    validatePhone(inputValue);
    break;
}

🧠 What Is Redux?
Redux is a state management library often used with React. It helps manage and centralize application state, especially in large-scale apps where multiple components need to share and update data consistently.



*/

// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }


const month = 34

switch (month) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("Febuary");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    case 6:
        console.log("June");
        break;
    case 7:
        console.log("July");
        break;
    case 8:
        console.log("Auguest");
        break;
    case 9:
        console.log("September");
        break;
    case 10:
        console.log("Octuber");
        break;
    case 11:
        console.log("November");
        break;
    case 12:
        console.log("December");
        break;
    
    default:
        console.log("enter a valid number");
        
        break;
        //default statement not run 
}