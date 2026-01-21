const menus = {
    "Italian Bistro": ["Pizza", "Pasta", "Lasagna"],
    "Spice Hub": ["Biryani", "Butter Chicken", "Naan"],
    "Burger Point": ["Cheeseburger", "Fries", "Cold Drink"]

};

const cart = [];

function showMenu(restaurant) {
    document.getElementById("restaurantName").innerText = restaurant;
    const menuItems = document.getElementById("menuItems");
    menuItems.innerHTML = "";

    menus[restaurant].forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${item}
            <button onclick="addToCart('${item}')">Add</button>
        `;
        menuItems.appendChild(li);
    });
}

function addToCart(item) {
    cart.push(item);
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    cart.forEach(item => {
        const li = document.createElement("li");
        li.innerText = item;
        cartItems.appendChild(li);
    });
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add items.");
        return;
    }

    let orderSummary = "Your Order:\n";
    cart.forEach((item, index) => {
        orderSummary += `${index + 1}. ${item}\n`;
    });

    alert(orderSummary + "\nOrder Placed Successfully! 🎉");

    // Clear cart after order
    cart.length = 0;
    displayCart();
}
