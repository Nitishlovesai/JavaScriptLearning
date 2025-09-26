const clock = document.getElementById('clock')
const clock1 = document.getElementById('clock1')
const clockUSA = document.getElementById('clock2')
// const clock2 = document.getElementById('clock')
// const clock = document.querySelector('clock')


// let date = new Date();
// console.log(date.toLocaleString());


setInterval(function(){
    let indiaDate = new Date();
    // console.log(date.toLocaleString());
    clock.innerHTML = indiaDate.toLocaleString();
    
} , 1000)

setInterval(function(){
    let chinaTime = new Date();
    // console.log(date.toLocaleString());
    clock1.innerHTML = chinaTime.toLocaleString("en-US", {
        timeZone: "Asia/Shanghai",
        year: "numeric",
        month: "2-digit",
        day:"2-digit",
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    })
    
} , 1000)

setInterval(function () {
    let usaTime = new Date();

    clockUSA.innerHTML = usaTime.toLocaleString("en-US" ,{
        timeZone:"America/New_York",
        year: "numeric",
        month:'2-digit',
        day:'2-digit',
        hour:'2-digit',
        minute:'2-digit',
        second:'2-digit'
    })
}, 1000)

