/*
    Alice Zahora
    Class: Web 200
    Assignment: Final Project
    Date: 11/14/2026
*/

// ELEMENTS FROM HTML //
//array of all toppings
const toppings = document.getElementsByName("toppings");
//popup with dynamic pizza information as customer chooses
const pizzaStatus = document.getElementById("pizzaStatus");
//open button for pizzaStatus
const openStatus = document.getElementById("openStatus");
//close button for pizzaStatus
const closeStatus = document.getElementById("closeStatus");

let cart = [];

// ADDING EVENT LISTENERS //
for(let i = 0; i!= toppings.length; i++)
{
    toppings[i].addEventListener("change", coverageSelectDisplay);
}
openStatus.addEventListener("click", function() {
    pizzaStatus.style.display = "flex";
})
closeStatus.addEventListener("click", function() {
    pizzaStatus.style.display = "none";
})

//Pizza object constructor
function Pizza(toppingsObject, premade = false, name = "Null", size = "small", crust = "normal", cheese = "normal")
{
    this.premade = premade;
    //if pizza doesn't have preset name, create one based on details
    this.name = (name == "Null")? namePizza(this) : name;
    this.size = size;
    this.crust = crust;
    this.cheese = cheese;
    this.toppings = toppingsObject;
    this.price = calculatePrice(this);
}
//Toppings object constructor
function Toppings(cheddar, mushrooms, peppers, olives, pepperoni, sausage, bacon, ham)
{
    this.cheddar = cheddar;
    this.mushrooms = mushrooms;
    this.peppers = peppers;
    this.olives = olives;
    this.pepperoni = pepperoni;
    this.sausage = sausage;
    this.bacon = bacon;
    this.ham = ham;
}
//calculate price of pizza
function calculatePrice(pizza)
{

}
//create name for pizza based off details
function createName(pizza)
{

}
//expands coverage selection if topping is selected
function coverageSelectDisplay()
{
    //get coverage div for the current topping
    coverageOptionsDiv = event.currentTarget.parentElement.nextElementSibling;

    //switch display of options div to opposite
    coverageOptionsDiv.style.display = event.currentTarget.checked? "flex" : "none";
}

