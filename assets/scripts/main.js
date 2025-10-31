let inputWeight = document.querySelector("#numberOne")
let inputTaille = document.querySelector("#numberTwo")
let resultNumber = document.querySelector("#resultNumber")
let resultSentence = document.querySelector("#resultSentence")


function imc() {
    let result = parseFloat(inputWeight.value) / (parseFloat(inputTaille.value) * parseFloat(inputTaille.value))
    console.log(isNaN(inputTaille.value));

    // isNAN pour indiquer "erreur"
    if (isNaN(inputWeight.value) || isNaN(inputTaille.value) || inputTaille.value < 0 || inputWeight.value < 0 || isNaN(result)) {
        resultNumber.textContent = "Erreur"
        resultNumber.style.color = "red"
        return
    }
    resultNumber.textContent = "Votre IMC est de: " + result.toFixed(2)
   


    if (result < 18.5) {
        resultSentence.textContent = "Maigre"

    } else if (result > 19 && result< 25) {
        resultSentence.textContent = "Normal"
        

    } else if (result > 26 && result < 30) {
        resultSentence.textContent = " Vous êtes en Surpoids"
        

    } else if (result > 31 && result < 40) {
        resultSentence.textContent = "Obésité Modéré"

    } else {
        resultSentence.textContent = "Obésité Sévère"

    }
    
    










}