document.addEventListener("DOMContentLoaded", function () {

    const menu = document.getElementById("menu");

    if (!menu) return;

    const grid = menu.querySelector(".grid");
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll(".card"));

    // Get product information from existing HTML
    const products = cards.map((card, index) => {
        const name = card.querySelector("h3").textContent.trim();
        const category = card.querySelector(".tag").textContent.trim();
        const priceText = card.querySelector(".price").textContent;
        const price = Number(
            priceText.replace(/,/g, "").match(/\d+/)?.[0] || 0
        );

        return {
            id: String(index),
            name,
            category,
            price
        };
    });

    // MENU FILTER
    const filterBox = document.createElement("div");
    filterBox.className = "menu-filters";
    filterBox.style.cssText =
        "display:flex;flex-wrap:wrap;gap:10px;margin:20px 0;";

    const categories = [
        "All",
        ...new Set(products.map(p => p.category))
    ];

    categories.forEach(category => {
        const button = document.createElement("button");
        button.textContent = category;
        button.type = "button";
        button.style.cssText =
            "padding:10px 16px;border:1px solid #b87955;border-radius:20px;cursor:pointer;";

        button.addEventListener("click", function () {
            cards.forEach((card, index) => {
                card.style.display =
                    category === "All" ||
                    products[index].category === category
                        ? ""
                        : "none";
            });
        });

        filterBox.appendChild(button);
    });

    grid.before(filterBox);

    // ADD CART BUTTONS
    cards.forEach((card, index) => {
        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.type = "button";
        button.style.cssText =
            "padding:10px 16px;margin-top:10px;cursor:pointer;";

        button.addEventListener("click", function () {
            addToCart(products[index].id);
        });

        card.querySelector(".card-body").appendChild(button);
    });

    // CART STORAGE
    let cart = {};

    try {
        cart = JSON.parse(
            localStorage.getItem("kesarBakeryCart")
        ) || {};
    } catch (error) {
        cart = {};
    }

    // CART DISPLAY
    const cartBox = document.createElement("div");
    cartBox.id = "shopping-cart";
    cartBox.style.cssText =
        "margin-top:30px;padding:20px;border:1px solid #ddd;border-radius:10px;";

    cartBox.innerHTML = `
        <h2>Shopping Cart</h2>
        <div id="cart-items"></div>
        <h3 id="cart-total">Total: ₹0</h3>
        <button type="button" id="clear-cart">
            Clear Cart
        </button>
    `;

    menu.appendChild(cartBox);

    const cartItems = cartBox.querySelector("#cart-items");
    const cartTotal = cartBox.querySelector("#cart-total");

    function saveCart() {
        localStorage.setItem(
            "kesarBakeryCart",
            JSON.stringify(cart)
        );
    }

    function addToCart(id) {
        cart[id] = (cart[id] || 0) + 1;
        saveCart();
        renderCart();
    }

    function renderCart() {
        cartItems.innerHTML = "";
        let total = 0;

        products.forEach(product => {
            const quantity = cart[product.id] || 0;

            if (quantity <= 0) return;

            const subtotal = product.price * quantity;
            total += subtotal;

            const item = document.createElement("div");
            item.style.cssText =
                "padding:10px 0;border-bottom:1px solid #ddd;";

            const name = document.createElement("strong");
            name.textContent = product.name;

            const details = document.createElement("p");
            details.textContent =
                `₹${product.price} × ${quantity} = ₹${subtotal}`;

            const decrease = document.createElement("button");
            decrease.textContent = "−";
            decrease.type = "button";
            decrease.addEventListener("click", () => {
                changeQuantity(product.id, -1);
            });

            const increase = document.createElement("button");
            increase.textContent = "+";
            increase.type = "button";
            increase.addEventListener("click", () => {
                changeQuantity(product.id, 1);
            });

            const remove = document.createElement("button");
            remove.textContent = "Remove";
            remove.type = "button";
            remove.addEventListener("click", () => {
                delete cart[product.id];
                saveCart();
                renderCart();
            });

            item.append(name, details, decrease, " ", increase, " ", remove);
            cartItems.appendChild(item);
        });

        cartTotal.textContent =
            "Total: ₹" + total.toLocaleString("en-IN");

        if (total === 0) {
            cartItems.textContent = "Your cart is empty.";
        }
    }

    function changeQuantity(id, amount) {
        cart[id] = (cart[id] || 0) + amount;

        if (cart[id] <= 0) {
            delete cart[id];
        }

        saveCart();
        renderCart();
    }

    // CLEAR CART
    cartBox.querySelector("#clear-cart")
        .addEventListener("click", function () {
            cart = {};
            saveCart();
            renderCart();
        });

    // DISPLAY SAVED CART
    renderCart();

});
