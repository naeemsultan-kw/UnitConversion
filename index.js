const lengthEl = document.getElementById('length-el')
const volumeEl = document.getElementById('volume-el')
const massEl = document.getElementById('mass-el')
const convertBtn = document.getElementById('convert-btn')

// convertBtn.addEventListener('click', function(){
//     if (isNaN(inputEl)){
//         alert("Please enter valid number")
//         return
//     }
// })


convertBtn.addEventListener('click', function(){
    const inputEl = document.getElementById('input-el').value
    const newInput = parseFloat(inputEl)
    // console.log(newInput)
    length(inputEl)
    volume(inputEl)
    mass(inputEl)
})

function length(value){
    let lenM = value / 3.281
    let lenF = value * 3.281
    lengthEl.textContent = `${value} meters = ${lenM.toFixed(2)} feet | ${value} feet = ${lenF.toFixed(2)} meters`
}
function volume(value){
    let Gal = value * 0.264
    let liter = value / 0.264
    volumeEl.textContent = `${value} liters = ${Gal.toFixed(2)} Gallons| ${value} Gallons = ${liter.toFixed(2)} liters`
}
function mass(value){
    let lenM = value * 2.204
    let lenF = value / 2.204
    massEl.textContent = `${value} kilos = ${lenM.toFixed(2)} pounds | ${value} pounds = ${lenF.toFixed(2)} kilos`
}




