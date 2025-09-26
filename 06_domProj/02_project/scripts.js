const form = document.querySelector("form")
const Weightguide = document.querySelector("#Weightguide");

form.addEventListener('submit' ,function(e){
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const result = document.querySelector("#result")


    if( isNaN(height) || height<0){
        result.innerHTML = `pls enter a valid height ${height} is not a valid height`
    }else if( isNaN(weight) || weight<0 ){
        result.innerHTML = `pls enter a valid weight ${weight} is not a valid weight`
    }
    else {
        //scope ka dhayan rakho
        const BMI = (weight / ((height * height) / 10000)).toFixed(2)
        result.innerHTML = `<span> this is your BODY mass Index${BMI} </span>`
        if (BMI<18.6) {
        Weightguide.innerHTML =`<span style= "color: yellow"> You are Under Weight </span>`
    } else if (BMI >=18.6 && BMI <24.9) {
        Weightguide.innerHTML =`<span style= "color: green"> You are Normal Weight </span>`
    }else {
        Weightguide.innerHTML = `<span style= "color: red"> You are Over Weight </span>`
    } 
    }


    
})