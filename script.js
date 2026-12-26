
// =============================================
// CAMPUS BITES - JAVASCRIPT
// WT LAB TASK 03
// =============================================


// =============================================
// 1. VARIABLES AND SCOPE
// =============================================

// Global variables
var canteenName = "Campus Bites";
let foodItem = "Chicken Biryani";
const gstRate = 0.05;

// IIFE - Application Initialization
(function () {
    console.log("Campus Bites Application Initialized!");
})();


// Variable Scope Button
document.getElementById("variableBtn").addEventListener("click", function () {

    var canteen = "Campus Bites";
    let item = "Veg Fried Rice";
    const price = 80;

    let output = `
    VAR:
    Canteen Name = ${canteen}

    LET:
    Food Item = ${item}

    CONST:
    Price = ₹${price}

    Global Variable:
    ${canteenName}

    GST Rate:
    ${gstRate * 100}%
    `;

    document.getElementById("variableOutput").textContent = output;

    console.log("Variable Demonstration");
    console.log(canteen, item, price);

});


// Global, Function, Block and Lexical Scope
function demonstrateScope() {

    var globalMessage = "Function Scope Example";

    function innerFunction() {
        let lexicalMessage = "Lexical Scope Example";

        return lexicalMessage;
    }

    let blockMessage = "";

    if (true) {
        let blockVariable = "Block Scope Example";
        blockMessage = blockVariable;
    }

    return `
    Global Scope:
    ${canteenName}

    Function Scope:
    ${globalMessage}

    Block Scope:
    ${blockMessage}

    Lexical Scope:
    ${innerFunction()}
    `;
}

document.getElementById("scopeOutput").textContent =
    demonstrateScope();


// =============================================
// 2. FUNCTIONS
// =============================================


// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn").addEventListener("click", function () {

    let total = calculateTotal(150, 2);

    document.getElementById("functionOutput").textContent =
        "Function Declaration\n" +
        "Food: Chicken Biryani\n" +
        "Price: ₹150\n" +
        "Quantity: 2\n" +
        "Total Price: ₹" + total;

});


// Function Expression
const calculateGST = function (amount) {
    return amount * gstRate;
};

document.getElementById("expressionBtn").addEventListener("click", function () {

    let gst = calculateGST(200);

    document.getElementById("functionOutput").textContent =
        "Function Expression\n" +
        "Amount: ₹200\n" +
        "GST (5%): ₹" + gst.toFixed(2);

});


// Arrow Function
const calculateDiscount = (amount) => {
    return amount * 0.10;
};

document.getElementById("arrowBtn").addEventListener("click", function () {

    let discount = calculateDiscount(500);

    document.getElementById("functionOutput").textContent =
        "Arrow Function\n" +
        "Amount: ₹500\n" +
        "Discount (10%): ₹" + discount.toFixed(2);

});


// Anonymous Function
document.getElementById("anonymousBtn").addEventListener("click", function () {

    document.getElementById("functionOutput").textContent =
        "Anonymous Function\n" +
        "An anonymous function has no function name.\n" +
        "It is executed when this button is clicked.";

});


// IIFE Function
document.getElementById("iifeBtn").addEventListener("click", function () {

    (function () {

        document.getElementById("functionOutput").textContent =
            "IIFE Demonstration\n" +
            "Immediately Invoked Function Expression\n" +
            "The function executes immediately after it is defined.";

    })();

});


// =============================================
// 3. EVENTS
// =============================================


// Mouse Events
const mouseBtn = document.getElementById("mouseBtn");
const mouseOutput = document.getElementById("mouseOutput");

mouseBtn.addEventListener("click", function () {
    mouseOutput.textContent = "Click Event Triggered!";
});

mouseBtn.addEventListener("dblclick", function () {
    mouseOutput.textContent = "Double Click Event Triggered!";
});

mouseBtn.addEventListener("mouseover", function () {
    mouseOutput.textContent = "Mouse Over Event!";
});

mouseBtn.addEventListener("mouseout", function () {
    mouseOutput.textContent = "Mouse Out Event!";
});

mouseBtn.addEventListener("mousedown", function () {
    mouseOutput.textContent = "Mouse Down Event!";
});

mouseBtn.addEventListener("mouseup", function () {
    mouseOutput.textContent = "Mouse Up Event!";
});


// Keyboard Events
const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function (event) {
    keyboardOutput.textContent =
        "Key Down: " + event.key;
});

keyboardInput.addEventListener("keyup", function (event) {
    keyboardOutput.textContent =
        "Key Up: " + event.key;
});


// Form Events
const eventName = document.getElementById("eventName");
const formOutput = document.getElementById("formOutput");

eventName.addEventListener("input", function () {
    formOutput.textContent =
        "Input Event: " + eventName.value;
});

eventName.addEventListener("change", function () {
    formOutput.textContent =
        "Change Event: " + eventName.value;
});

eventName.addEventListener("focus", function () {
    formOutput.textContent = "Input field focused!";
});

eventName.addEventListener("blur", function () {
    formOutput.textContent = "Input field lost focus!";
});

document.getElementById("formTestBtn").addEventListener("click", function () {

    formOutput.textContent =
        "Form Submitted! Welcome " + eventName.value;

});


// Window and Document Events
const windowOutput = document.getElementById("windowOutput");

window.addEventListener("load", function () {
    console.log("Window Loaded Successfully!");
});

document.addEventListener("DOMContentLoaded", function () {
    console.log("HTML Document Loaded!");
});

window.addEventListener("resize", function () {
    windowOutput.textContent =
        "Window resized! Width: " + window.innerWidth + "px";
});

window.addEventListener("scroll", function () {
    windowOutput.textContent =
        "Page scrolling... Current position: " + window.scrollY;
});


// =============================================
// 4. EVENT HANDLING AND TRIGGERS
// =============================================


// Inline Event Handling
function inlineMessage() {

    document.getElementById("triggerOutput").textContent =
        "Inline Event Handling Executed!";

}


// DOM Event Property
document.getElementById("domBtn").onclick = function () {

    document.getElementById("triggerOutput").textContent =
        "DOM Event Property Executed!";

};


// addEventListener()
const listenerBtn = document.getElementById("listenerBtn");

function listenerMessage() {

    document.getElementById("triggerOutput").textContent =
        "addEventListener() Executed!";

}

listenerBtn.addEventListener("click", listenerMessage);


// removeEventListener()
document.getElementById("removeListenerBtn").addEventListener("click", function () {

    listenerBtn.removeEventListener("click", listenerMessage);

    document.getElementById("triggerOutput").textContent =
        "Event Listener Removed Successfully!";

});


// click() Method
document.getElementById("autoAddBtn").addEventListener("click", function () {

    document.getElementById("actualAddBtn").click();

    document.getElementById("triggerOutput").textContent =
        "Programmatically triggered Add to Cart!";

});


// =============================================
// 5. FOOD MENU AND SHOPPING CART
// =============================================


// Food Details
const foodPrices = {
    "Veg Fried Rice": 80,
    "Chicken Biryani": 150,
    "Masala Dosa": 60,
    "Sandwich": 50,
    "Fresh Juice": 40
};


// Cart Object
let cart = {};


// Function to add items to cart
function addToCart(item) {

    if (cart[item]) {
        cart[item].quantity++;
    } else {

        cart[item] = {
            price: foodPrices[item],
            quantity: 1
        };

    }

    updateCart();

}


// Add to Cart Buttons
document.querySelectorAll(".add-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        let item = button.dataset.item;

        addToCart(item);

    });

});


// Hidden Button for click() Demonstration
document.getElementById("actualAddBtn").addEventListener("click", function () {

    addToCart("Veg Fried Rice");

});


// Function Declaration - Calculate Subtotal
function calculateSubtotal() {

    let subtotal = 0;

    for (let item in cart) {

        subtotal += cart[item].price * cart[item].quantity;

    }

    return subtotal;

}


// Function Expression - Calculate GST
const getGST = function (subtotal) {

    return subtotal * gstRate;

};


// Arrow Function - Calculate Discount
const getCartDiscount = (subtotal) => {

    if (subtotal >= 300) {
        return subtotal * 0.10;
    }

    return 0;

};


// Update Cart Display
function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (Object.keys(cart).length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        for (let item in cart) {

            let quantity = cart[item].quantity;
            let price = cart[item].price;
            let total = quantity * price;

            let cartRow = document.createElement("div");

            cartRow.className = "cart-item";

            cartRow.innerHTML = `
                <div>
                    <strong>${item}</strong>
                    <p>₹${price} × ${quantity} = ₹${total}</p>
                </div>

                <div>
                    <button class="decrease-btn">−</button>
                    <span>${quantity}</span>
                    <button class="increase-btn">+</button>
                    <button class="remove-btn">Remove</button>
                </div>
            `;

            cartRow.querySelector(".decrease-btn").addEventListener("click", function () {

                cart[item].quantity--;

                if (cart[item].quantity <= 0) {
                    delete cart[item];
                }

                updateCart();

            });

            cartRow.querySelector(".increase-btn").addEventListener("click", function () {

                cart[item].quantity++;

                updateCart();

            });

            cartRow.querySelector(".remove-btn").addEventListener("click", function () {

                delete cart[item];

                updateCart();

            });

            cartItems.appendChild(cartRow);

        }

    }


    // Bill Calculation
    let subtotal = calculateSubtotal();

    let gst = getGST(subtotal);

    let discount = getCartDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;


    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        finalTotal.toFixed(2);


    // Custom Event
    document.dispatchEvent(new CustomEvent("cartUpdated", {
        detail: {
            subtotal: subtotal,
            totalItems: Object.keys(cart).length
        }
    }));

}


// =============================================
// 6. CUSTOM EVENTS
// =============================================


// Listen for Custom Cart Event
document.addEventListener("cartUpdated", function (event) {

    console.log("Cart Updated!");
    console.log("Subtotal: ₹" + event.detail.subtotal);
    console.log("Different Items: " + event.detail.totalItems);

});


// Generate Custom Event Button
document.getElementById("customEventBtn").addEventListener("click", function () {

    const customEvent = new CustomEvent("campusMessage", {
        detail: {
            message: "Welcome to Campus Bites!"
        }
    });

    document.dispatchEvent(customEvent);

});


// Listen for Custom Event
document.addEventListener("campusMessage", function (event) {

    document.getElementById("triggerOutput").textContent =
        event.detail.message;

});


// =============================================
// 7. POPUP BOXES
// =============================================


// Alert Box
document.getElementById("alertBtn").addEventListener("click", function () {

    alert("Welcome to Campus Bites!");

});


// Confirm Box
document.getElementById("confirmBtn").addEventListener("click", function () {

    let result = confirm("Do you want to confirm your order?");

    if (result) {

        alert("Order Confirmation Accepted!");

    } else {

        alert("Order Confirmation Cancelled!");

    }

});


// Prompt Box
document.getElementById("promptBtn").addEventListener("click", function () {

    let customerName = prompt("Please enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        document.getElementById("customerOutput").textContent =
            "Welcome, " + customerName + "!";

    } else {

        document.getElementById("customerOutput").textContent =
            "No name entered.";

    }

});


// =============================================
// 8. FOOD SEARCH
// =============================================

document.getElementById("searchFood").addEventListener("input", function () {

    let searchValue = this.value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(function (card) {

        let foodName = card.dataset.name.toLowerCase();

        if (foodName.includes(searchValue)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});


// =============================================
// 9. CHECKOUT
// =============================================

document.getElementById("checkoutBtn").addEventListener("click", function () {

    if (Object.keys(cart).length === 0) {

        alert("Your cart is empty! Please add food items first.");

        return;

    }

    let confirmOrder = confirm("Are you sure you want to place your order?");

    if (confirmOrder) {

        let customerName = prompt("Enter your name to complete the order:");

        if (customerName === null || customerName.trim() === "") {

            alert("Order cancelled. Please enter your name.");

            return;

        }

        let finalTotal =
            Number(document.getElementById("finalTotal").textContent);

        alert(
            "Thank you, " + customerName + "!\n\n" +
            "Your order has been placed successfully.\n" +
            "Total Amount: ₹" + finalTotal.toFixed(2)
        );

        cart = {};

        updateCart();

        document.dispatchEvent(new CustomEvent("orderPlaced", {
            detail: {
                customer: customerName,
                amount: finalTotal
            }
        }));

    }

});


// Listen for Order Placed Event
document.addEventListener("orderPlaced", function (event) {

    console.log("Order Placed Successfully!");
    console.log("Customer: " + event.detail.customer);
    console.log("Amount: ₹" + event.detail.amount);

});


// =============================================
// 10. DARK AND LIGHT THEME
// =============================================

document.getElementById("themeToggle").addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {

        this.textContent = "🌙 Dark Mode";

    } else {

        this.textContent = "☀️ Light Mode";

    }

});


// =============================================
// APPLICATION START
// =============================================

updateCart();

console.log("Campus Bites is Ready!");
