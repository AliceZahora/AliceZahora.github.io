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
let customToppings = new Toppings();
customPizza.changeOne("toppings", customToppings);

// ADDING EVENT LISTENERS //
for(let i = 0; i!= toppings.length; i++)
{
    toppings[i].addEventListener("change", coverageSelectDisplay);
}
//object setup
for(let i = 0; i!= inputs.length; i++)
{
    inputs[i].addEventListener("change", function ()
    {
        if(this.name == "toppings")
        {
            //if topping was selected
            if(this.checked)
            {
                //name of coverage input is topping+Coverage
                let coverageName = this.value + "Coverage";
                //get the checked radio button for the coverage selection of the topping
                let thisCoverage = document.querySelector("input[name='" + coverageName + "']:checked").value;
                //set this topping to the coverage level retrieved above
                customToppings.changeOne(this.value, thisCoverage);
            }
            //if topping was deselected
            else
            {
                //unset topping in object
                customToppings.changeOne(this.value, "");
            }
        }
        else if(this.name.includes("Coverage"))
        {
            let toppingName = this.getAttribute("data-coverageFor");
            customToppings.changeOne(toppingName, this.value);
        }
        else
        {
            customPizza.changeOne(this.name, this.value);
        }

        pizzaOject.innerHTML = "";
        outputDetails(customPizza, 0);
    });
}
openStatus.addEventListener("click", function() {
    pizzaStatus.style.display = "flex";
})
closeStatus.addEventListener("click", function() {
    pizzaStatus.style.display = "none";
})

//Pizza object constructor
function Pizza(premade = false, name, size, sauce, crust, cheese, toppingsObject)
{
    //calculate price of pizza
    this.calculatePrice = function ()
    {
        let price = 0;
        return price;
    }
    //create name for pizza based off details
    this.createName = function ()
    {
        let name = "temp";
        return name;
    }

    this.premade = premade;
    //if pizza doesn't have preset name, create one based on details
    this.name = (name == null)? this.createName() : name;
    this.size = size;
    this.crust = crust;
    this.sauce = sauce;
    this.cheese = cheese;
    this.toppings = toppingsObject;
    this.price = this.calculatePrice();

    //changes any one object key to a new value
    this.changeOne = function (keyName, value)
    {
        this[keyName] = value;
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

     //changes any one object key to a new value
    this.changeOne = function (keyName, value)
    {
        this[keyName] = value;
    }
}
//output object details
function outputDetails(object, doHideNulls)
{
    for (const key in object) {
        if (!Object.hasOwn(object, key)) continue;
        //ignore methods
        if(typeof(object[key]) == "function") continue;

        //if value is object, iterate through it hiding "none"s
        if(typeof(object[key]) == "object")
        {
            pizzaOject.innerHTML += "toppings: <br>";
            outputDetails(object[key], 1);
            continue;
        }

        let value = object[key];

        //skip row if value is null and nulls should be hidden
        if(doHideNulls && (value == null || value == "")) continue;

        //if value not set yet, make it empty instead of undefined
        value = (value == null)? "" : value;

        //TEMPORARY FOR OUTPUTING TOPPINGS, WILL CHANGE WHEN OUTPUT
        //STYLING IS REFINED
        //////////////////////////////////////////////////////////
        if(doHideNulls)
        {
            pizzaOject.innerHTML += "&emsp;";
        }
        //output key value pair
        pizzaOject.innerHTML += key + ": " + value + "<br>";
    }
}
//expands coverage selection if topping is selected
function coverageSelectDisplay()
{
    //get coverage div for the current topping
    coverageOptionsDiv = event.currentTarget.parentElement.nextElementSibling;

    //switch display of options div to opposite
    coverageOptionsDiv.style.display = event.currentTarget.checked? "flex" : "none";
}

