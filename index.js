let barsIcon = document.getElementById("bars");

let mobileNav = document.getElementById("mobile-nav");

mobileNav.classList.add("hide");

barsIcon.addEventListener("click", function () {
  if (mobileNav.classList.contains("hide")) {
    mobileNav.classList.remove("hide");
    mobileNav.classList.add("flex");
  } else {
    mobileNav.classList.remove("flex");
    mobileNav.classList.add("hide");
  }
});

let api = "https://dummyjson.com/products/category/laptops";

let htmlProducts = document.getElementById("products");
let htmlCarts = document.getElementById("carts");
let cartIcon = document.getElementById("cartIcon");

htmlCarts.classList.add("hide");

cartIcon.addEventListener("click", function () {
  if (htmlCarts.classList.contains("hide")) {
    htmlCarts.classList.remove("hide");
    htmlCarts.classList.add("flex");
  } else {
    htmlCarts.classList.remove("flex");
    htmlCarts.classList.add("hide");
  }
});

let products = [];
let cart = [];

function addToCart(index) {
  cart.push(products[index]);
  htmlCarts.innerHTML = "";
  cart.forEach((product) => {
    htmlCarts.innerHTML += `
        <div class="cart-product">
            <img src="${product.thumbnail}" />
            <p>X</p>
            <p>${"$" + product.price}</p>
        </div>
    `;
  });
  let total = 0;
  cart.forEach((product) => {
    total += product.price;
  });
}

async function getProducts() {
  try {
    const response = await fetch(api);
    const data = await response.json();
    products = data.products;

    products.forEach((product, index) => {
      htmlProducts.innerHTML += `
                <div class="product">
          <img src="${product.thumbnail}" />
          <h2>${product.title}</h2>
          <p>
            ${product.description}
          </p>
          <div class="cart">
            <div class="carttext">
              <h5> ${"$" + product.price}</h5>
            </div>
            <div class="carticon" onclick="addToCart(${index})">
              <i class="fa-solid fa-cart-arrow-down"></i>
            </div>
          </div>
        </div>
            `;
    });
  } catch (error) {
    console.error("Error:", error);
  }
}

getProducts();
