let products = [
    {name: "Laptop", price: 50000},
    {name: "Phone", price: 20000},
    {name: "Tablet", price: 30000}
];

function displayProducts() {
    let container = document.getElementById("productList");
    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
            <p>${product.name} - ₹${product.price}</p>
        `;
    });
}

function sortProducts(type) {
    if(type === "low") {
        products.sort((a, b) => a.price - b.price);
    } else {
        products.sort((a, b) => b.price - a.price);
    }
    displayProducts();
}

displayProducts();