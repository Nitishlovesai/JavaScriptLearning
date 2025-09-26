// dates  date is an object in js  date is an object in javaScriopt

// let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString()); //Thu Sep 11 2025 00:32:11 GMT+0530 (India Standard Time)
// console.log(myDate.toLocaleString()); //Thu Sep 11 2025
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toLocaleTimeString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON()); //2025-09-10T19:02:11.959Z

//let myCreatedDate = new Date(2023, 6, 15)

//let myCreatedDate = new Date(2023, 6, 15, 5,3)

// let myCreatedDate = new Date("2023-07-15")
// console.log(myCreatedDate.toDateString());

// let myTimeStamp = Date.now()

// console.log(myTimeStamp);


console.log(Math.floor(Date.now()/1000));


let newDate = new Date()
console.log(newDate.getDate());
console.log(newDate.getMonth()+1);



newDate.toLocaleString('default', {
    weekday :"long"
})