// STEPUP Sneaker Store - JavaScript

const products = [
  {id:1,name:"Air Sprint Red",category:"Running",price:18500,rating:"4.8",label:"BEST SELLER",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=85"},
  {id:2,name:"Urban Classic",category:"Lifestyle",price:14900,rating:"4.7",label:"POPULAR",image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=85"},
  {id:3,name:"Court Legend",category:"Basketball",price:22500,rating:"4.9",label:"NEW",image:"https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700&q=85"},
  {id:4,name:"Cloud Runner",category:"Running",price:19900,rating:"4.6",label:"LIGHTWEIGHT",image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700&q=85"},
  {id:5,name:"Street Low",category:"Lifestyle",price:13200,rating:"4.5",label:"EVERYDAY",image:"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700&q=85"},
  {id:6,name:"Power Dunk",category:"Basketball",price:24900,rating:"4.9",label:"LIMITED",image:"https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700&q=85"}
];

let cart = [];
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-PK");
}

function displayProducts(items) {
  productGrid.innerHTML = "";
  if (items.length === 0) {
    productGrid.innerHTML = '<p class="no-results">No sneakers found. Try another search.</p>';
    return;
  }

  items.forEach(function(product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-label">${product.label}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="category">${product.category} · ★ ${product.rating}</p>
        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-btn" onclick="addToCart(${product.id})">Add to cart +</button>
        </div>
      </div>`;
    productGrid.appendChild(card);
  });
}

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const filtered = products.filter(function(product) {
    const matchesName = product.name.toLowerCase().includes(searchText);
    const matchesCategory = category === "All" || product.category === category;
    return matchesName && matchesCategory;
  });
  displayProducts(filtered);
}

function addToCart(productId) {
  const selectedProduct = products.find(function(product) {
    return product.id === productId;
  });
  const existingItem = cart.find(function(item) {
    return item.id === productId;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({...selectedProduct, quantity:1});
  }
  updateCart();
}

function changeQuantity(productId, amount) {
  const item = cart.find(function(product) {
    return product.id === productId;
  });
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) {
    cart = cart.filter(function(product) {
      return product.id !== productId;
    });
  }
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const totalQuantity = cart.reduce((sum,item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(function(item) {
    return `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <small>${formatPrice(item.price)}</small>
          <div class="qty-controls">
            <button onclick="changeQuantity(${item.id},-1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${item.id},1)">+</button>
          </div>
        </div>
        <strong>${formatPrice(item.price * item.quantity)}</strong>
      </div>`;
  }).join("");
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

document.getElementById("cartButton").addEventListener("click", function() {
  document.getElementById("cartOverlay").classList.add("show");
});
document.getElementById("closeCart").addEventListener("click", function() {
  document.getElementById("cartOverlay").classList.remove("show");
});
document.getElementById("cartOverlay").addEventListener("click", function(event) {
  if (event.target.id === "cartOverlay") {
    event.currentTarget.classList.remove("show");
  }
});
document.getElementById("checkoutBtn").addEventListener("click", function() {
  if (cart.length === 0) {
    alert("Your cart is empty. Add a sneaker first!");
  } else {
    alert("Thank you! This is a student demo checkout. Your order total is " + document.getElementById("cartTotal").textContent);
    cart = [];
    updateCart();
    document.getElementById("cartOverlay").classList.remove("show");
  }
});

document.getElementById("menuBtn").addEventListener("click", function() {
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach(function(link) {
  link.addEventListener("click", function() {
    document.getElementById("nav").classList.remove("open");
  });
});

document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("formMessage").textContent = "Thanks! Your demo message has been received.";
  this.reset();
});

// Show all products when the page opens.
displayProducts(products);


// ================================
// SCROLL REVEAL ANIMATIONS
// ================================

// Add a reveal class to main sections and animate them when they appear.
const revealElements = document.querySelectorAll(
  ".section-heading, .toolbar, .about, .contact, footer"
);

revealElements.forEach(function(element) {
  element.classList.add("reveal-on-scroll");
});

// IntersectionObserver detects when an element enters the screen.
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(function(element) {
    revealObserver.observe(element);
  });
} else {
  // Fallback for older browsers: show all content normally.
  revealElements.forEach(function(element) {
    element.classList.add("is-visible");
  });
}
