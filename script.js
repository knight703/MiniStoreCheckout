// Required calculation function
function calculateItemAmount(price, quantity) {
    return price * quantity;
}

// Required discount function
function calculateDiscount(subtotal) {
    let discountRate = 0;

    if (subtotal >= 5000) {
        discountRate = 0.10;
    } else if (subtotal >= 3000) {
        discountRate = 0.07;
    } else if (subtotal >= 1000) {
        discountRate = 0.05;
    } else {
        discountRate = 0;
    }

    return subtotal * discountRate;
}

// Required delivery fee function
function getDeliveryFee(option) {
    let fee;

    switch (option) {
        case "1":
            fee = 0;
            break;

        case "2":
            fee = 80;
            break;

        case "3":
            fee = 150;
            break;

        default:
            fee = 0;
    }

    return fee;
}


// Get HTML elements
const productCountInput = document.getElementById("productCount");
const productsContainer = document.getElementById("productsContainer");
const calculateBtn = document.getElementById("calculateBtn");


// Dynamically generate product fields
productCountInput.addEventListener("input", function () {
    const productCount = Number(productCountInput.value);

    productsContainer.innerHTML = "";

    if (productCount > 0 && Number.isInteger(productCount)) {

        for (let i = 0; i < productCount; i++) {

            const productDiv = document.createElement("div");
            productDiv.className = "product";

            productDiv.innerHTML = `
                <h3>Product ${i + 1}</h3>

                <label for="productName-${i}">Product Name</label>
                <input 
                    type="text" 
                    id="productName-${i}" 
                    placeholder="Enter product name"
                >

                <label for="productPrice-${i}">Price</label>
                <input 
                    type="number" 
                    id="productPrice-${i}" 
                    min="0.01"
                    step="0.01"
                    placeholder="Enter price"
                >

                <label for="productQuantity-${i}">Quantity</label>
                <input 
                    type="number" 
                    id="productQuantity-${i}" 
                    min="1"
                    placeholder="Enter quantity"
                >
            `;

            productsContainer.appendChild(productDiv);
        }
    }
});


// Calculate order
calculateBtn.addEventListener("click", function () {

    const customerName = document.getElementById("customerName").value.trim();
    const productCount = Number(productCountInput.value);
    const validationMessage = document.getElementById("validationMessage");
    const orderSummary = document.getElementById("orderSummary");

    // Clear previous messages
    validationMessage.textContent = "";
    orderSummary.innerHTML = "";

    // Validate customer name
    if (customerName === "") {
        validationMessage.textContent = "Please enter the customer name.";
        return;
    }

    // Validate product count
    if (
        productCount <= 0 ||
        !Number.isInteger(productCount)
    ) {
        validationMessage.textContent =
            "Please enter a valid positive whole number for the number of products.";
        return;
    }

    let subtotal = 0;
    let productDetails = "";

    // Process every product using a for loop
    for (let i = 0; i < productCount; i++) {

        const productName = document
            .getElementById(`productName-${i}`)
            .value
            .trim();

        const price = Number(
            document.getElementById(`productPrice-${i}`).value
        );

        const quantity = Number(
            document.getElementById(`productQuantity-${i}`).value
        );

        // Validate product name
        if (productName === "") {
            validationMessage.textContent =
                `Please enter a name for Product ${i + 1}.`;
            return;
        }

        // Validate price
        if (isNaN(price) || price <= 0) {
            validationMessage.textContent =
                `Please enter a valid positive price for Product ${i + 1}.`;
            return;
        }

        // Validate quantity
        if (
            isNaN(quantity) ||
            quantity <= 0 ||
            !Number.isInteger(quantity)
        ) {
            validationMessage.textContent =
                `Please enter a valid positive whole-number quantity for Product ${i + 1}.`;
            return;
        }

        // Calculate item amount
        const itemAmount = calculateItemAmount(price, quantity);

        // Accumulate subtotal
        subtotal += itemAmount;

        // Build product details
        productDetails += `
            <div class="product">
                <strong>${i + 1}. ${productName}</strong>
                <p>Price: ₱${price.toFixed(2)}</p>
                <p>Quantity: ${quantity}</p>
                <p>Amount: ₱${itemAmount.toFixed(2)}</p>
            </div>
        `;
    }

    // Calculate discount
    const discountAmount = calculateDiscount(subtotal);

    let discountRate = 0;

    if (subtotal >= 5000) {
        discountRate = 10;
    } else if (subtotal >= 3000) {
        discountRate = 7;
    } else if (subtotal >= 1000) {
        discountRate = 5;
    } else {
        discountRate = 0;
    }

    // Get delivery information
    const deliveryOption = document.getElementById("deliveryOption").value;
    const deliveryFee = getDeliveryFee(deliveryOption);

    let deliveryType = "";

    switch (deliveryOption) {
        case "1":
            deliveryType = "Store Pickup";
            break;

        case "2":
            deliveryType = "Standard Delivery";
            break;

        case "3":
            deliveryType = "Express Delivery";
            break;

        default:
            deliveryType = "Unknown";
    }

    // Calculate final amount
    const finalAmount = subtotal - discountAmount + deliveryFee;

    // Display complete order summary
    orderSummary.innerHTML = `
        <h2>ORDER SUMMARY</h2>

        <p><strong>Customer:</strong> ${customerName}</p>

        ${productDetails}

        <hr>

        <p><strong>Subtotal:</strong> ₱${subtotal.toFixed(2)}</p>
        <p><strong>Discount Rate:</strong> ${discountRate}%</p>
        <p><strong>Discount Amount:</strong> ₱${discountAmount.toFixed(2)}</p>
        <p><strong>Delivery Type:</strong> ${deliveryType}</p>
        <p><strong>Delivery Fee:</strong> ₱${deliveryFee.toFixed(2)}</p>

        <h3>Final Amount: ₱${finalAmount.toFixed(2)}</h3>
    `;
});
