/*
    Alice Zahora
    Class: Web 200
    Assignment: Final Project
    Date: 11/14/2026
*/

// ELEMENTS FROM HTML //
//array of all toppings
const toppings = document.getElementsByName("toppings");
//array of all inputs
const inputs = document.getElementsByTagName("input");
//popup with dynamic pizza information as customer chooses
const pizzaStatus = document.getElementById("pizzaStatus");
//output of pizza object details
const pizzaOject = document.getElementById("pizzaObject");
//open button for pizzaStatus
const openStatus = document.getElementById("openStatus");
//close button for pizzaStatus
const closeStatus = document.getElementById("closeStatus");

let cart = [];
//create pizza base for customer
let customPizza = new Pizza();

// ADDING EVENT LISTENERS //
for(let i = 0; i!= toppings.length; i++)
{
    toppings[i].addEventListener("change", coverageSelectDisplay);
}
for(let i = 0; i!= inputs.length; i++)
{
    inputs[i].addEventListener("change", function ()
    {
        customPizza.changeOne(this.name, this.value);
        pizzaOject.innerHTML = "";

        //output all key value pairs for pizza in status box
        for (const key in customPizza) {
            //ignore methods
            if(typeof(customPizza[key]) == "function") continue;
            if (!Object.hasOwn(customPizza, key)) continue;

            let value = customPizza[key];
            //if value not set yet, make it empty instead of undefined
            value = (value == null)? "" : value;

            //output key value pair
            let fullInfo = key + ": " + value + "<br>";
            pizzaOject.innerHTML += fullInfo;
        }
    });
}
openStatus.addEventListener("click", function() {
    pizzaStatus.style.display = "flex";
})
closeStatus.addEventListener("click", function() {
    pizzaStatus.style.display = "none";
})

//Pizza object constructor
function Pizza(premade = false, name, size, crust, cheese, toppingsObject)
{
    this.premade = premade;
    //if pizza doesn't have preset name, create one based on details
    this.name = (name == "Null")? this.createName : name;
    this.size = size;
    this.crust = crust;
    this.cheese = cheese;
    this.toppings = toppingsObject;
    this.price = this.calculatePrice;

    //changes any one object key to a new value
    this.changeOne = function (keyName, value)
    {
        this[keyName] = value;
    }
    //calculate price of pizza
    this.calculatePrice = function ()
    {

    }
    //create name for pizza based off details
    this.createName = function ()
    {

    }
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
//expands coverage selection if topping is selected
function coverageSelectDisplay()
{
    //get coverage div for the current topping
    coverageOptionsDiv = event.currentTarget.parentElement.nextElementSibling;

    //switch display of options div to opposite
    coverageOptionsDiv.style.display = event.currentTarget.checked? "flex" : "none";
}

