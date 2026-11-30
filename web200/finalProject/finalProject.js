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
//subtitle that tells customer how much toppings cost
const toppingSubtitle = document.getElementById("toppingSubtitle");
//button for adding pizza to cart
const addToCart = document.getElementById("addToCart");
//form
const buildForm = document.getElementById("buildForm");
//sidecart
const sidecart = document.getElementById("sidecart");

let cart = [];
let toppingCount = 0;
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
                toppingCount ++;
            }
            //if topping was deselected
            else
            {
                //unset topping in object
                customToppings.changeOne(this.value, "");
                toppingCount--;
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
        //calculate new price
        customPizza.updatePrice();
        //calculate new name
        customPizza.updateName();
        outputDetails(customPizza, 0);
    });
}
openStatus.addEventListener("click", function()
{
    pizzaStatus.style.display = "flex";
});
closeStatus.addEventListener("click", function()
{
    pizzaStatus.style.display = "none";
});
addToCart.addEventListener("click", function ()
{
    //makes sure inputs are valid before continuing
    if(buildForm.reportValidity())
    {
        //reset input fields
        buildForm.reset();

        sidecart.showModal();

        //add pizza object to cart array
        cart.push(customPizza);

        //reset variables to prepare for another pizza
        customPizza = new Pizza();
        customToppings = new Toppings();
        customPizza.changeOne("toppings", customToppings);

        //reset HTML to prepare for new inputs
        pizzaOject.innerHTML = "";
        window.scrollTo(0,0);
    }
});

//Pizza object constructor
function Pizza(premade = false, name, size, sauce, crust, cheese, toppingsObject)
{
    //calculate price of pizza
    this.updatePrice = function ()
    {
        //how much extra toppings cost based on size of pizza
        let toppingCharge = 0;
        //amount of extra toppings customer chose (2 free)
        let toppingExtra = toppingCount - 2;

        //set initial price to size
        if(this.size == "small")
        {
            this.price = 5.99;
            toppingCharge = 0.50;
        }
        else if(this.size == "medium")
        {
            this.price = 6.99;
            toppingCharge = 1.00;
        }
        else if(this.size == "large")
        {
            this.price = 7.99;
            toppingCharge = 1.50;
        }
        else {
            this.price = "Choose size";
            return;
        }

        //add dollar if special crust
        if(this.crust == "cheese" || this.crust == "deep dish")
        {
            this.price += 1;
        }
        //if customer has extra toppings
        if(toppingExtra > 0)
        {
            //multiply each extra topping by the extra charge and add that
            //to price
            this.price += toppingExtra * toppingCharge;
        }

        //if pizza size was chosen, update topping subtitle to match
        if(toppingCharge != 0)
        {
            toppingSubtitle.innerHTML =  "2 Free ($ " + toppingCharge.toFixed(2) + " per extra)";
        }
    }
    //update name for pizza based off details
    this.updateName = function ()
    {
        if (this.size == null)
        {
            this.name = "pizza";
        }
        else
        {
            this.name = (this.crust == "cheesy bread" || this.crust == "deep-dish")? this.size + " " + this.crust : this.size;
            this.name += " pizza";
        }
    }

    this.premade = premade;
    //if pizza doesn't have preset name, create one based on details
    (name == null)? this.updateName() : this.name = name;
    this.size = size;
    this.crust = crust;
    this.sauce = sauce;
    this.cheese = cheese;
    this.toppings = toppingsObject;
    this.updatePrice();

    //changes any one object key to a new value
    this.changeOne = function (keyName, value)
    {
        this[keyName] = value;
    }
}
//Toppings object constructor
function Toppings(cheddar, mushrooms, peppers, olives, pepperoni, sausage, bacon, ham, topPrice)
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

