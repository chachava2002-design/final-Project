import { getProducts } from "./modules/api.js";
import { initBurger } from "./modules/burger.js";
import { initValidation } from "./modules/validation.js";

let allProducts = [];

async function initApp() {
  initBurger();
  initValidation();

  allProducts = await getProducts();
  renderProducts(allProducts);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.type;
      const filtered =
        type === "all"
          ? allProducts
          : allProducts.filter((p) => p.product_type === type);
      renderProducts(filtered);
    });
  });

  window.addEventListener("scroll", () => {
    const header = document.getElementById("main-header");
    header.classList.toggle("scrolled", window.scrollY > 50);
  });
}

function renderProducts(items) {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = items
    .map(
      (item) => `
        <div class="product-card">
            <img src="${item.api_featured_image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>$${item.price}</p>
        </div>
    `
    )
    .join("");
}

document
  .querySelector(".accordion-header")
  .addEventListener("click", function () {
    this.parentElement.classList.toggle("active");
  });

if (!localStorage.getItem("accepted")) {
  document.getElementById("cookie-notice").style.display = "flex";
}
document.getElementById("accept-cookies").onclick = () => {
  localStorage.setItem("accepted", "true");
  document.getElementById("cookie-notice").style.display = "none";
};

initApp();

new Swiper(".mySwiper", { autoplay: true });

import { fetchDimeProducts } from "./js/api.js";
import Swiper from "swiper/bundle";
import "swiper/css/bundle";
import ScrollReveal from "scrollreveal";

async function init() {
  const products = await fetchDimeProducts();
  renderGrid(products);

  ScrollReveal().reveal(".product-card", { delay: 200, distance: "50px" });
}

init();
