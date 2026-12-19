/*
    Alice Zahora
    Class: Web 200
    Assignment: Final Project
    Date: 12/18/2026

    INSTRUCTIONS

        Create a functional pizza order application using HTML, JavaScript, AJAX, and JSON.

            - Include fields for name, address, and phone number.
            - Allow for multiple toppings per pizza, with at least six toppings to choose from.
            - Allow for multiple pizzas per order.
            - Include support for at least three pizza sizes, with different prices for toppings based on pizza size.
                i.e. $.75 per topping for small pizz and $1.50 per topping on large pizza
            - Dynamically display order information and price total as pizzas and toppings are added.
            - Include 10% sales tax.
            - Include a comments section for special notes and/or delivery instructions.
            - Your solution will include an Order object, which contains a Customer object, an array of
                Pizza objects, and a nested array of toppings for each pizza.
            - Use AJAX and JSON to submit order information.
*/

let xhttp = new XMLHttpRequest();

xhttp.onload = function ()
{
    //if no errors
    if(this.readyState == 4 && this.status == 200)
    {
        //call function to populate each field with proper options using json
        //(ie size with small, medium, large, etc.)
        setupOptions(this.responseText);
    }
}

xhttp.open("GET", "pizzaSelection.json");
xhttp.send();

// ELEMENTS FROM HTML //
//array of all toppings
const toppings = document.getElementsByName("toppings");
//array of all inputs
const inputs = document.getElementsByTagName("input");
//popup with dynamic pizza information as customer chooses
const pizzaStatus = document.getElementById("pizzaStatus");
//open button for pizzaStatus
const openStatus = document.getElementById("openStatus");
//close button for pizzaStatus
const closeStatus = document.getElementById("closeStatus");
//subtitle that tells customer how much toppings cost
const toppingSubtitle = document.getElementById("toppingSubtitle");
//button for adding pizza to cart
const addToCart = document.getElementById("addToCart");
const buildForm = document.getElementById("buildForm");
const sidecart = document.getElementById("sidecart");
const allCartItems = document.getElementById("allCartItems");
const subtotal = document.getElementById("subtotalAmount");
const delivery = document.getElementById("deliveryAmount");
const tax = document.getElementById("taxAmount");
const total = document.getElementById("totalAmount");
const emptyCart = document.getElementById("emptyCart");
const checkoutButton = document.getElementById("checkoutButton");
const contactForm = document.getElementById("contactForm");
const buildPage = document.getElementById("buildPage");
const previewImage = document.getElementById("previewImage");
const pizzaObject = document.getElementById("pizzaObject");
const miniCartButton = document.getElementById("miniCartButton");

let cart = {};
let toppingCount = 0;
//create pizza base for customer
let customPizza = new Pizza();
let customToppings = new Toppings();
let itemCount = 0;

customPizza.changeOne("toppings", customToppings);

// ADDING EVENT LISTENERS //
openStatus.addEventListener("click", function()
{
    pizzaStatus.style.display = "grid";
});
closeStatus.addEventListener("click", function()
{
    pizzaStatus.style.display = "none";
});
miniCartButton.addEventListener("click", function ()
{
    sidecart.showModal();

    //if cart is empty, display overlay
    if(allCartItems.children.length == 0)
    {
        emptyCart.style.display = "flex";
    }
});
addToCart.addEventListener("click", triggerCart);
checkoutButton.addEventListener("click", triggerCheckout);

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
        if(this.crust == "cheesy bread" || this.crust == "deep-dish")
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

        //round to nearest hundreth
        this.price = (Math.round(this.price * 100)/100)
    }
    //update name for pizza based off details
    this.updateName = function ()
    {
        if (this.size == null)
        {
            this.name = "Pizza";
        }
        else
        {
            this.name = (this.crust == "cheesy bread" || this.crust == "deep-dish")? toTitle(this.size) + " " + toTitle(this.crust) : toTitle(this.size);
            this.name += " Pizza";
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
    this.qty = 1;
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
function toTitle(str)
{
    return (str.charAt(0).toUpperCase() + str.slice(1));
}
function setupOptions(jsonResponse)
{
    const allLegends = document.getElementsByClassName("buildLegend");
    const jsonOptions = JSON.parse(jsonResponse);

    const maxColumns = 4;
    let currentColumn = 0;
    let columnArray = [];

    let toppingRow = document.createElement("div");
    toppingRow.classList.add("toppingRow");

    for(let i = 0; i!= maxColumns; i++)
    {
        let toppingColumn = document.createElement("div");
        toppingColumn.classList.add("toppingColumn");
        columnArray.push(toppingColumn);
    }

    //iterate through all legends (so all option sections)
    for(let i = 0; i!= allLegends.length; i++)
    {
        //retrieve field name from legend and format to match
        let field = allLegends[i].innerHTML.trim().toLowerCase();

        jsonOptions[field].forEach((option, index) => {
            let newDetail = "";
            let hasDetail = false;

            //if option has extra details aka is an object with more info
            //adjust accordingly
            if(typeof(option) == "object")
            {
                newDetail = Object.values(option)[0];
                option = Object.keys(option)[0];
                hasDetail = true;
            }

            //create label
            let label = document.createElement("label");
            label.classList.add("buildLabel");
            label.htmlFor = field + option;

            let labelText = option.toUpperCase();

            //create radio input field for option
            let input = document.createElement("input");

            input.type = "radio";
            input.name = field;
            input.id = label.htmlFor;
            input.value = option;
            input.required = true;
            input.addEventListener("change", processInput);

            if(field == "crust" && hasDetail)
            {
                labelText = labelText + " (+ $" + newDetail.toFixed(2) + ")";
            }
            else if(field == "cheese")
            {
                input.classList.add("noRadio");
                //append icon to cheese choices
                label.innerHTML = newDetail;
            }

            let textNode = document.createTextNode(labelText);

            //adjust elements/format based on field
            if(field == "size")
            {
                //adjust detail to match desired format
                newDetail = "$ " + newDetail;

                let div = document.createElement("div");
                div.classList.add("leftRadio");

                let priceP = document.createElement("p");
                priceP.classList.add("buildPrice");
                priceP.innerHTML = newDetail;

                //add new elements to DOM
                div.appendChild(input);
                div.appendChild(textNode);
                label.appendChild(div);
                label.appendChild(priceP);
            }
            else
            {
                //add new elements to DOM
                label.appendChild(input);
                label.appendChild(textNode);
            }

            if(field == "toppings")
            {
                input.required = false;
                input.type = "checkbox";
                input.addEventListener("change", coverageSelectDisplay);

                let imageURL = "url(images/" + option + ".webp)";
                label.style.backgroundImage = imageURL;

                let singleTopping = document.createElement("div");
                singleTopping.classList.add("toppingDiv");

                let coverageDiv = document.createElement("div");
                coverageDiv.classList.add("coverageOptions");

                let possibleCoverage = ["left", "right", "whole"];
                let coverageIcons = ['<i class="fa-solid fa-circle-half-stroke coverageDetail"></i>',
                    '<i class="fa-solid fa-circle-half-stroke fa-rotate-180 coverageDetail"></i>',
                    '<i class="fa-solid fa-circle coverageDetail"></i>'
                ];

                for(let y = 0; y!= possibleCoverage.length; y++)
                {
                    let newId = option + "Cov" + possibleCoverage[y][0].toUpperCase();

                    let coverageLabel = document.createElement("label");
                    coverageLabel.classList.add("coverageButtonLabel");
                    coverageLabel.htmlFor = newId;

                    let coverageButton = document.createElement("input");
                    coverageButton.type = "radio";
                    coverageButton.name = option + "Coverage";
                    coverageButton.classList.add("coverageButton");
                    coverageButton.setAttribute("data-coverage-for", option);
                    coverageButton.value = possibleCoverage[y];
                    coverageButton.id = newId;
                    coverageButton.addEventListener("change", processInput);

                    //set default to full coverage
                    if(y == 2)
                    {
                        coverageButton.defaultChecked = true;
                    }

                    coverageLabel.appendChild(coverageButton);
                    coverageLabel.insertAdjacentHTML("beforeEnd", coverageIcons[y]);
                    coverageDiv.appendChild(coverageLabel);
                }

                singleTopping.appendChild(label);
                singleTopping.appendChild(coverageDiv);
                columnArray[currentColumn].appendChild(singleTopping);

                //increment which column we're on
                currentColumn++;

                //if columns matches max, start new row
                if(currentColumn == maxColumns)
                {
                    //reset columns
                    currentColumn = 0;
                }
            }
            else
            {
                allLegends[i].parentElement.appendChild(label);
            }
        });

        //after all topping options are iterated through, append what was created
        if(field == "toppings")
        {
            //add all columns to row, then add it to DOM
            for(let i = 0; i!= maxColumns; i++)
            {
                toppingRow.appendChild(columnArray[i]);
            }
            allLegends[i].parentElement.appendChild(toppingRow);
        }
    }

}
//output object details
function outputDetails(object, doHideNulls)
{
    for (const key in object) {
        if (!Object.hasOwn(object, key)) continue;
        //ignore methods
        if(typeof(object[key]) == "function") continue;

        let row = document.createElement("tr");
        let objectKey = document.createElement("td");
        let objectValue = document.createElement("td");
        objectValue.style.textAlign = "right";

        let value = object[key];

        //skip row if value is null and nulls should be hidden
        //or if row itself should be hidden
        if((doHideNulls && (value == null || value == "")) ||
            (key == "premade" || key == "qty")) continue;

        //if value not set yet, make it empty instead of undefined
        value = (value == null)? "" : value;

        if(doHideNulls)
        {
            //output key value pair
            objectKey.innerHTML = "&emsp;" + key + ": ";
        }
        else
        {
             //output key value pair
            objectKey.innerHTML = key + ": ";
        }

        //if value is object, iterate through it for all toppings + details
        if(typeof(object[key]) == "object")
        {
            objectValue.innerHTML = value;
            row.append(objectKey);
            pizzaObject.append(row);
            outputDetails(object[key], 1);
            continue;
        }

        objectValue.innerHTML = value;
        row.append(objectKey);
        row.append(objectValue);
        pizzaObject.append(row);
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
function triggerCart()
{
    //makes sure inputs are valid before continuing
    if(buildForm.reportValidity())
    {
        //hide empty cart message as default
        emptyCart.style.display = "none";

        //add pizza to sidecart output
        createCartItems(customPizza);
        calculatePrices();

        //reset input fields
        buildForm.reset();

        sidecart.showModal();

        //reset variables to prepare for another pizza
        customPizza = new Pizza();
        customToppings = new Toppings();
        customPizza.changeOne("toppings", customToppings);
        toppingCount = 0;
        previewImage.innerHTML = "";

        //reset HTML to prepare for new inputs
        pizzaObject.innerHTML = "";

        let allCoverage = document.querySelectorAll(".coverageOptions");
        for(let i = 0; i!= allCoverage.length; i++)
        {
            allCoverage[i].style.display = "none";
        }
        window.scrollTo(0,0);
    }
}
function createCartItems(item)
{
    let cartItem = document.createElement("div");
    let itemId = "cartItem" + (itemCount);
    cartItem.classList.add("cartItem");

    //add pizza object to cart dictionary with id of html element
    cart[itemId] = customPizza;

    //clone pizza image from preview to cart
    let image = previewImage.cloneNode(true);
    delete image.id;
    cartItem.appendChild(image);

    //create container for pizza name, toppings, and qty
    let detailsAndNum = document.createElement("div");
    detailsAndNum.classList.add("detailsAndNum");

    //create pizza name element and set it to object - name
    let pizzaName = document.createElement("p");
    pizzaName.classList.add("pizzaName");
    pizzaName.innerHTML = item.name;

    //create list for toppings
    let toppingsList = document.createElement("ul");
    toppingsList.classList.add("toppingsList");

    let toppingsObject = item.toppings;

    //for each topping
    for (const topping in toppingsObject) {
        if (!Object.hasOwn(toppingsObject, topping)) continue;

        const toppingValue = toppingsObject[topping];
        //ignore methods
        if(typeof(toppingValue) == "function") continue;

        //if topping was chosen, create list item for said topping
        if(toppingValue != null && toppingValue != "")
        {
            let listItem = document.createElement("li");
            listItem.classList.add("toppingListItem");
            listItem.innerHTML = topping + ": " + toppingValue;
            toppingsList.appendChild(listItem);
        }
    }

    //create number input for quantity
    let pizzaQty = document.createElement("input");
    pizzaQty.id = "pizzaQty" + itemCount;
    pizzaQty.type = "number";
    pizzaQty.min = "1";
    pizzaQty.max = "99";
    pizzaQty.value = item.qty;
    pizzaQty.classList.add("pizzaQty");
    pizzaQty.myParam = itemId;
    pizzaQty.addEventListener("change", changeQty);

    //append children to container div
    detailsAndNum.appendChild(pizzaName);
    detailsAndNum.appendChild(toppingsList);
    detailsAndNum.appendChild(pizzaQty);

    //create container div for delete button and price
    let deleteAndPrice = document.createElement("div");
    deleteAndPrice.classList.add("deleteAndPrice");

    //create button to remove item from cart
    let deletePizza = document.createElement("button");
    deletePizza.classList.add("deletePizza");
    deletePizza.innerHTML = "X";
    deletePizza.myParam = itemId;
    deletePizza.addEventListener("click", deleteItem);

    //create price element and set it to object - price
    let pizzaPrice = document.createElement("p");
    pizzaPrice.classList.add("pizzaPrice");
    pizzaPrice.innerHTML = item.price;

    //append children to container div
    deleteAndPrice.appendChild(deletePizza);
    deleteAndPrice.appendChild(pizzaPrice);

    //append all details about item to item card
    cartItem.appendChild(detailsAndNum);
    cartItem.appendChild(deleteAndPrice);

    //append item card to cart div
    allCartItems.appendChild(cartItem);

    itemCount++;
}
function calculatePrices()
{
    let sub = 0;

    for (const item in cart) {
        if (!Object.hasOwn(cart, item)) continue;
        sub += Math.round(((cart[item].price) * cart[item].qty) * 100)/100;
    }

    //set totals for sidecart
    subtotal.innerHTML = sub.toFixed(2);
    tax.innerHTML = ((Math.round((.10 * parseFloat(sub + delivery.innerHTML)) * 100))/100).toFixed(2);
    total.innerHTML = "$ " + ((Math.round((sub + parseFloat(delivery.innerHTML) + parseFloat(tax.innerHTML)) * 100))/100).toFixed(2);
}
function deleteItem()
{
    //id of item this delete is associated with
    let itemId = event.currentTarget.myParam;

    //remove pizza from cart
    delete cart[itemId];

    //delete element from DOM
    event.currentTarget.closest(".cartItem").remove();

    //if cart is empty, display overlay
    if(allCartItems.children.length == 0)
    {
        //if currently on build page
        if(buildPage.style.display != "none")
        {
            emptyCart.style.display = "flex";
        }
        //if currently in final order page, empty cart should take you back to build
        //(can't buy zero items)
        else
        {
            location.reload();
            return;
        }
    }

    //update prices to match current cart
    calculatePrices();
}
function changeQty()
{
    //sku of item this qty input is associated with
    let itemId = event.currentTarget.myParam;

    cart[itemId].qty = event.currentTarget.value;

    calculatePrices();
}
function processInput()
{
    let input = event.currentTarget;

    if(input.name == "toppings")
    {
        //if topping was selected
        if(input.checked)
        {
            //name of coverage input is topping+Coverage
            let coverageName = input.value + "Coverage";
            //get the checked radio button for the coverage selection of the topping
            let inputCoverage = document.querySelector("input[name='" + coverageName + "']:checked").value;
            //set input topping to the coverage level retrieved above
            customToppings.changeOne(input.value, inputCoverage);
            toppingCount ++;


            //add topping image to pizza image div, adjust class for pizza side
            let toppingImage = document.createElement("img");
            toppingImage.classList.add("toppingImage");
            toppingImage.name = input.value + "Graphic";

            //whole is default so no extra class needed
            if(inputCoverage == "left" || inputCoverage == "right")
            {
                toppingImage.classList.add(inputCoverage + "Side");
            }

            //put cheddar on bottom or it will cover everything
            if(input.value != "cheddar")
            {
                toppingImage.style.zIndex = "10";
            }

            toppingImage.src = "images/graphics/" + input.value + "Graphic.webp";
            previewImage.appendChild(toppingImage);
        }
        //if topping was deselected
        else
        {
            //unset topping in object
            customToppings.changeOne(input.value, "");
            toppingCount--;

            //remove topping image if topping removed
            previewImage.querySelector("[name='" + input.value + "Graphic']").remove();
        }
    }
    else if(input.name.includes("Coverage"))
    {
        let toppingName = input.getAttribute("data-coverage-for");

        //add proper class, remove old to change side of topping
        let currentImage = previewImage.querySelector("[name='" + toppingName + "Graphic']");

        //get PREVIOUS topping coverage before its adjusted
        //whole coverage doesnt have special class, no need to remove
        if(customToppings[toppingName] == "left" || customToppings[toppingName] == "right")
        {
            currentImage.classList.remove(customToppings[toppingName] + "Side");
        }

        //whole coverage doesnt have special class, no need to add
        if(input.value != "whole")
        {
            currentImage.classList.add(input.value + "Side");
        }

        customToppings.changeOne(toppingName, input.value);
    }
    else
    {
        customPizza.changeOne(input.name, input.value);
    }

    pizzaObject.innerHTML = "";
    //calculate new price
    customPizza.updatePrice();
    //calculate new name
    customPizza.updateName();
    outputDetails(customPizza, 0);
}
//hide buildPage and sidecart, show checkout page
function triggerCheckout()
{
    const checkoutPage = document.getElementById("checkoutPage");
    const summaryFieldset = document.getElementById("summaryFieldset");
    const cartSummary = document.getElementById("cartSummary");

    setupOrderForm();

    buildPage.style.display = "none";
    sidecart.close();
    checkoutPage.style.display = "flex";

    //copy sidecart to order summary
    summaryFieldset.appendChild(allCartItems);
    summaryFieldset.appendChild(cartSummary);
}
//add event listeners to order form
function setupOrderForm()
{
    let phone = document.getElementById("phone");
    let country = document.getElementById("country");
    let zip = document.getElementById("zip");

    phone.addEventListener("keydown", editInput);
    country.addEventListener("blur", checkStateView);
    zip.addEventListener("input", checkInput);

    contactForm.addEventListener("submit", submitSuccess);
}
//validate input
function checkInput()
{
    let input = event.currentTarget;

    if(!input.validity.patternMismatch)
    {
        input.setCustomValidity("");
    }
    else
    {
        input.setCustomValidity(input.getAttribute("data-message"));
    }
}
//trigger state input if applicable (if user from US)
function checkStateView()
{
    let country = event.currentTarget.value.toLowerCase();

    //only ask for state if in the usa
    if(country == "usa" || country == "us" || country == "united states" ||
        country == "united states of america" || country == "united states (us)")
    {
        document.getElementById("stateDiv").style.display = "flex";
    }
    else {
        document.getElementById("stateDiv").style.display = "none";
    }
}
//auto set up formatting for phone field
function editInput()
{
    let input = event.currentTarget;

    //auto add - for phone number formatting
    if((input.value.length == 1 || input.value.length == 5 || input.value.length == 9) &&
        (event.key != "Backspace"))
    {
        input.value += "-";
    }
}
//function for final order submission
async function submitSuccess()
{
    event.preventDefault();

    //customer object with customer details from form
    let customer = {};
    let contactElements = contactForm.elements;

    //store all form inputs in new customer object
    for(let i = 0; i!= contactElements.length; i++)
    {
        let element = contactElements[i];

        if(element.type != "input" || element.type != "selection") continue;
        customer[element.name] = element.value;
    }

    //order object with all order details (customer + cart)
    let order = {
        finalCart: cart,
        customerInfo: customer
    };

    //send order to server using json and ajax
    let jsonOrder = JSON.stringify(order);

    //try catch structure from assign12
    try
    {
        //post info to fake api to mimic real world scenario
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            body: jsonOrder
        });

        //throw error if fetch returns error
        if(!response.ok)
        {
            throw new Error("Error: " + response.status);
        }

        let received = await response.json();
        alert("Order Successfully Placed!");
    }
    //output error message
    catch(error)
    {
        console.error(error);
    }

    //mimic submission since cannot POST with Github
    location.reload();
}
