let products = [];
const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const colorFilter = document.getElementById("colorFilter");

fetch("products.json")
    .then(res => res.json())
    .then(data => {
        products = data;
        displayProducts(products);
    });

function displayProducts(list) {
    productList.innerHTML = "";
    list.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>${product.brand}</p>
      <p>$${product.price}</p>
      <button class="detail" onclick="showDetail(${product.id})">Detail</button>
      <button class="delete" onclick="deleteProduct(${product.id})">Delete</button>
    `;
        productList.appendChild(card);
    });
}

function showDetail(id) {
    const product = products.find(p => p.id === id);
    const detailContent = document.getElementById("detailContent");
    detailContent.innerHTML = `
    <h2>${product.title}</h2>
    <img src="${product.image}" style="width:200px;height:200px;">
    <p><b>Brand:</b> ${product.brand}</p>
    <p><b>Category:</b> ${product.category}</p>
    <p><b>Color:</b> ${product.color}</p>
    <p><b>Price:</b> $${product.price}</p>
    <p>${product.description}</p>
  `;
    document.getElementById("productDetail").classList.remove("hidden");
}

document.getElementById("closeDetail").addEventListener("click", () => {
    document.getElementById("productDetail").classList.add("hidden");
});

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    displayProducts(products);
}

categoryFilter.addEventListener("change", filterProducts);
colorFilter.addEventListener("change", filterProducts);

function filterProducts() {
    const category = categoryFilter.value;
    const color = colorFilter.value;
    let filtered = products;

    if (category !== "all") {
        filtered = filtered.filter(p => p.category === category);
    }
    if (color !== "all") {
        filtered = filtered.filter(p => p.color === color);
    }
    displayProducts(filtered);
}

const modal = document.getElementById("productDetail");
const closeBtn = document.getElementById("closeDetail");


closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});


modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.add("hidden");
    }
});

