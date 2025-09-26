// -------------------Object Destructuring-------------

const course = {
     couresName : "Js in hindi ",
     coursPrize : 999,
     courseMentor : "Nitish"
}

// course.courseInstructor

const {courseMentor : instructor} =course

//console.log(courseMentor)
console.log(instructor);


const navbar = ({campany}) =>{


}

navbar(company = "hitesh")