// Navbar toggle functionality
const navbarLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
  // Toggle mobile menu visibility
  document.body.classList.toggle("show-mobile-menu");
});

// Close menu when the close button is clicked
menuCloseButton.addEventListener("click", () => menuOpenButton.click());

// Close menu when nav link is clicked
navbarLinks.forEach((link) => {
  link.addEventListener("click", () => menuOpenButton.click());
});

/* Initializing Swiper */
let swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  // Pagination bullets
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },
  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  // Responsive breakpoints
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  }
});

// Cart functionality
let cartCount = 0;
const cartCountElement = document.getElementById('cart-count');
const cartItemsList = document.getElementById('cart-items-list');
let cartItems = [];

document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    cartCountElement.textContent = cartCount;

    const itemName = button.getAttribute('data-name');
    const itemPrice = button.getAttribute('data-price');
    cartItems.push({ name: itemName, price: itemPrice });

    updateCartDisplay();

    alert(`${itemName} - $${itemPrice} has been added to your cart!`);
  });
});

function updateCartDisplay() {
  cartItemsList.innerHTML = ''; // Clear the list before displaying the updated cart

  cartItems.forEach(item => {
    const listItem = document.createElement('li');
    listItem.textContent = `${item.name} - $${item.price}`;
    cartItemsList.appendChild(listItem);
  });
}

document.querySelector('.nav-cart').addEventListener('click', () => {
  const cartSection = document.getElementById('cart-section');
  cartSection.style.display = cartSection.style.display === 'block' ? 'none' : 'block';
});