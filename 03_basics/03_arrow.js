//this refers to current context
// isme jo bhi current context hai usme user ki jo value hai usko print karo 

const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);
        // this key word refers to current context
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);  //in the node enviroment this refer to empty string but in the web console it show the window object as it is global scope

/*
browser ke andar jo global object hai wo window object hai 
*/




// function chai(){
//     let username = "hitesh"
//     console.log(this.username); //output: - undefined
// }

// chai()

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);
// }




//Arrow function
const chai =  () => {
    let username = "hitesh"
    //console.log(this);
}


// chai()




//ye hai explict return 
// const addTwo = (num1, num2) => {
//     return num1 + num2
// }


//this is implict return 
// const addTwo = (num1, num2) =>  num1 + num2


// {curly barket mein return likhn hoga }  , 
//( small barcket mein return nhi rekhna hoga )\

//niche wela hai inplict return 
// const addTwo = (num1, num2) => ( num1 + num2 )



//ye hai object ko return karne ka tarike
const addTwo = (num1, num2) => ({username: "hitesh"})


console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach(() => {})









const addTwo = (num1 , num2) => {}