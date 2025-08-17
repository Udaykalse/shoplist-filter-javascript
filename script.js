let products = {
  data: [
    {
      id: 1,
      productName: "Regular White T-Shirt",
      category: "Topwear",
      price: "30",
      image: "./../assets/White-T-shirt.webp",
      rating: 4.5,
      description: "Classic white cotton t-shirt for everyday wear."
    },
    {
      id: 2,
      productName: "Boxfresh Gary Trousers",
      category: "Bottomwear",
      price: "45",
      image: "./../assets/Boxfresh-Gary-Trousers.webp",
      rating: 4.2,
      description: "Comfortable and stylish trousers for casual occasions."
    },
    {
      id: 3,
      productName: "Brown Leather Jacket",
      category: "Jacket",
      price: "120",
      image: "./../assets/Brown-Leather-Jacket.webp",
      rating: 4.8,
      description: "Premium quality leather jacket with a perfect fit."
    },
    {
      id: 4,
      productName: "Jersey Pants",
      category: "Bottomwear",
      price: "50",
      image: "./../assets/Jersey-Pants.webp",
      rating: 4.0,
      description: "Soft jersey pants for ultimate comfort."
    },
    {
      id: 5,
      productName: "Knitted Top",
      category: "Topwear",
      price: "40",
      image: "./../assets/Knitted-Top.webp",
      rating: 4.3,
      description: "Elegant knitted top for a sophisticated look."
    },
    {
      id: 6,
      productName: "Premium Leather Jacket",
      category: "Jacket",
      price: "150",
      image: "./../assets/Leather-Jacket.webp",
      rating: 4.9,
      description: "High-end leather jacket with superior craftsmanship."
    },
    {
      id: 7,
      productName: "Red Linen Trousers",
      category: "Bottomwear",
      price: "60",
      image: "./../assets/Red-Linen-Blend-Kick-Flare-Trousers .webp",
      rating: 4.1,
      description: "Lightweight linen trousers for summer days."
    },
    {
      id: 8,
      productName: "Short Sleeve Shirt",
      category: "Topwear",
      price: "35",
      image: "./../assets/short-shirt.webp",
      rating: 4.4,
      description: "Casual short sleeve shirt for a relaxed style."
    },
    {
      id: 9,
      productName: "Denim Short Skirt",
      category: "Bottomwear",
      price: "55",
      image: "./../assets/Short-Skirt.webp",
      rating: 4.6,
      description: "Trendy denim skirt for a fashionable look."
    },
    {
      id: 10,
      productName: "Sports Smart Watch",
      category: "Watch",
      price: "80",
      image: "./../assets/sportswatch.webp",
      rating: 4.7,
      description: "Feature-packed smartwatch for fitness enthusiasts."
    }
  ]
};

// Generate product cards
function generateProductCards() {
  const productsContainer = document.getElementById('products');
  productsContainer.innerHTML = '';
  
  products.data.forEach((product, index) => {
    let card = document.createElement("div");
    card.classList.add("card", product.category, "hide");
    card.style.animationDelay = `${index * 0.1}s`;
    
    // Product image with hover effect
    let imgContainer = document.createElement("div");
    imgContainer.classList.add("image-container");
    
    let image = document.createElement("img");
    image.setAttribute("src", product.image);
    image.setAttribute("alt", product.productName);
    imgContainer.appendChild(image);
    
    // Product details
    let container = document.createElement("div");
    container.classList.add("container");
    
    let name = document.createElement("h5");
    name.classList.add("product-name");
    name.innerText = product.productName.toUpperCase();
    
    let price = document.createElement("h6");
    price.innerHTML = `<span>₹${product.price}</span>`;
    
    // Rating stars
    let rating = document.createElement("div");
    rating.classList.add("rating");
    rating.innerHTML = generateRatingStars(product.rating);
    
    // Add to cart button
    let addToCart = document.createElement("button");
    addToCart.classList.add("add-to-cart");
    addToCart.innerHTML = `<i class="fas fa-shopping-cart"></i> Add to Cart`;
    
    container.appendChild(name);
    container.appendChild(rating);
    container.appendChild(price);
    container.appendChild(addToCart);
    
    card.appendChild(imgContainer);
    card.appendChild(container);
    
    productsContainer.appendChild(card);
  });
}

// Generate rating stars
function generateRatingStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let starsHTML = '';
  
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      starsHTML += `<i class="fas fa-star"></i>`;
    } else if (i === fullStars + 1 && hasHalfStar) {
      starsHTML += `<i class="fas fa-star-half-alt"></i>`;
    } else {
      starsHTML += `<i class="far fa-star"></i>`;
    }
  }
  
  return starsHTML;
}

// Filter products by category
function filterProduct(value) {
  const buttons = document.querySelectorAll(".button-value");
  buttons.forEach(button => {
    if (value.toLowerCase() === button.innerText.toLowerCase()) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });

  const elements = document.querySelectorAll(".card");
  elements.forEach(element => {
    if (value === "all") {
      element.classList.remove("hide");
      element.style.display = "block";
    } else {
      if (element.classList.contains(value)) {
        element.classList.remove("hide");
        element.style.display = "block";
      } else {
        element.classList.add("hide");
        element.style.display = "none";
      }
    }
  });
}

// Search functionality
document.getElementById("search").addEventListener("click", () => {
  const searchInput = document.getElementById("search-input").value.trim().toUpperCase();
  const elements = document.querySelectorAll(".product-name");
  const cards = document.querySelectorAll(".card");
  
  elements.forEach((element, index) => {
    if (element.innerText.includes(searchInput)) {
      cards[index].classList.remove("hide");
      cards[index].style.display = "block";
    } else {
      cards[index].classList.add("hide");
      cards[index].style.display = "none";
    }
  });
});

// Allow search on Enter key
document.getElementById("search-input").addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    document.getElementById("search").click();
  }
});

// Initialize the page
window.onload = () => {
  generateProductCards();
  filterProduct("all");
  
  // Add animation to cards as they appear
  const cards = document.querySelectorAll('.card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
      }
    });
  }, { threshold: 0.1 });
  
  cards.forEach(card => {
    observer.observe(card);
  });
};
