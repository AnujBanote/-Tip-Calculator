"use strict"

const bill= document.getElementById("bill");
const service= document.querySelector("#service");
let people= document.querySelector("#people");
const tip= document.querySelector("#tip")
const tipBtn= document.querySelector("#tipBtn")

function tipCalc(){
    const billValue = Number(bill.value);
    let tipPercentage = Number(service.value);
    const sharingPeople = Number(people.value);

    if (!billValue || !tipPercentage || !sharingPeople || sharingPeople < 1 ) {
        tip.textContent = "Please enter valid inputs.";
        return;
    }

    const tipValue = (tipPercentage / 100) * billValue;
    const payValue = (billValue + tipValue)/sharingPeople;

    tip.textContent = `₹${payValue.toFixed(2)} each`;
     
}   

