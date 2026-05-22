/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const input = document.getElementById("numeric-input")
const convertBtn = document.getElementById("convert-btn")

convertBtn.addEventListener("click", function() {
    const inputValue = input.value
    let lengthConversion = `${inputValue} meters = ${(inputValue * 3.281).toFixed(3)} feet | ${inputValue} feet = ${(inputValue / 3.281).toFixed(3)} meters`
    let volumeConversion = `${inputValue} liters = ${(inputValue * 0.264).toFixed(3)} gallons | ${inputValue} gallons = ${(inputValue * 3.785).toFixed(3)} liters`
    let massConversion = `${inputValue} kilograms = ${(inputValue * 2.205).toFixed(3)} pounds | ${inputValue} pounds = ${(inputValue / 2.205).toFixed(3)} kilograms`
    document.getElementById("length").textContent = lengthConversion
    document.getElementById("volume").textContent = volumeConversion
    document.getElementById("mass").textContent = massConversion
})