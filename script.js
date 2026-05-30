
    // Function to fetch and display product details
    function displayProductDetails() {
        const params = new URLSearchParams(window.location.search);

        // Fetch product details from query parameters
        const productImage = params.get('image');
        const productTitle = params.get('title');
        const productPrice = params.get('price');
        const productDescription = params.get('description');

        // Select elements on the single product page
        const productImageElement = document.querySelector('.single-product-image-section img');
        const productTitleElement = document.querySelector('.single-product-content-section h1');
        const productPriceElement = document.querySelector('.single-product-content-section h3');
        const productDescriptionElement = document.querySelector('.single-product-content-section p');

        // Update elements with product details
        if (productImage) {
            productImageElement.src = productImage;
            productImageElement.alt = productTitle || 'Product Image';
        }
        if (productTitle) {
            productTitleElement.textContent = productTitle;
        }
        if (productPrice) {
            productPriceElement.innerHTML = `Rs ${productPrice}/- <del>599/-</del>`;
        }
        if (productDescription) {
            productDescriptionElement.textContent = productDescription;
        }
    }

    // Call the function on page load
    displayProductDetails();

    function validateForm(event) {
        event.preventDefault();  // Prevent form from submitting
        
        let isValid = true;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
    
        // Clear previous errors
        document.getElementById('nameError').textContent = '';
        document.getElementById('emailError').textContent = '';
        document.getElementById('messageError').textContent = '';
        document.getElementById('successMessage').textContent = '';
    
        // Name validation
        if (name === '') {
            document.getElementById('nameError').textContent = 'Name is required';
            isValid = false;
        }
    
        // Email validation
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (email === '') {
            document.getElementById('emailError').textContent = 'Email is required';
            isValid = false;
        } else if (!emailRegex.test(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address';
            isValid = false;
        }
    
        // Message validation
        if (message === '') {
            document.getElementById('messageError').textContent = 'Message is required';
            isValid = false;
        }
    
        // If form is valid, hide form and show thank you message
        if (isValid) {
            document.getElementById('formContainer').style.display = 'none';
            document.getElementById('thankYouMessage').style.display = 'block';
        }
    
        return isValid;
    }



   
  // Show popup after 3 seconds
  setTimeout(function() {
    document.getElementById("promo").style.display = "flex";
}, 3000);

// Close popup function
function closePromo() {
    document.getElementById("promo").style.display = "none";
}



document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-link-container a");

    navLinks.forEach(link => {
        link.addEventListener("mouseenter", () => {
            link.style.color = "#ff4500"; // Change color
        });

        link.addEventListener("mouseleave", () => {
            link.style.color = ""; // Reset to default
        });
    });
});





//SMOOTH SCROLL
document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.style.scrollBehavior = "smooth";
});


/* ===== CART FUNCTIONALITY ===== */

// Cart management object
const CartManager = {
    // Get cart from localStorage
    getCart: function() {
        const cart = localStorage.getItem('watchCart');
        return cart ? JSON.parse(cart) : [];
    },

    // Save cart to localStorage
    saveCart: function(cart) {
        localStorage.setItem('watchCart', JSON.stringify(cart));
    },

    // Add item to cart
    addItem: function(productTitle, productPrice) {
        const cart = this.getCart();
        
        // Check if item already exists
        const existingItem = cart.find(item => item.title === productTitle);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                title: productTitle,
                price: productPrice,
                quantity: 1,
                timestamp: new Date().getTime()
            });
        }
        
        this.saveCart(cart);
        return cart.length;
    },

    // Get total items in cart
    getTotalItems: function() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    }
};

// Show notification when item is added to cart
function showCartNotification(productTitle) {
    // Remove previous notification if exists
    const prevNotification = document.querySelector('.cart-notification');
    if (prevNotification) {
        prevNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <strong>✓ Added to Cart!</strong><br>
        <small>${productTitle}</small>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.add('remove');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Initialize cart buttons on page load
document.addEventListener('DOMContentLoaded', function() {
    const cartButtons = document.querySelectorAll('.cart-button');
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get product information
            const productContainer = this.closest('.product-container');
            const productTitle = productContainer.querySelector('h3').textContent;
            const productPrice = productContainer.querySelector('h5').textContent;
            
            // Add to cart
            const totalItems = CartManager.addItem(productTitle, productPrice);
            
            // Show notification
            showCartNotification(productTitle);
            
            // Visual feedback on button
            const originalText = this.innerHTML;
            this.innerHTML = '✓ Added!';
            this.style.backgroundColor = '#28a745';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.backgroundColor = '#6b3dd3';
            }, 2000);

            console.log(`Cart now has ${totalItems} items`);
        });
    });

    // Update cart on single product page
    const singleProductCartBtn = document.querySelector('.single-product-content-section button');
    if (singleProductCartBtn) {
        singleProductCartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productTitle = document.querySelector('.single-product-content-section h1').textContent;
            const priceText = document.querySelector('.single-product-content-section h3').textContent;
            
            // Extract price number
            const priceMatch = priceText.match(/(\d+)/);
            const price = priceMatch ? priceMatch[0] : '0';
            
            // Add to cart
            const totalItems = CartManager.addItem(productTitle, price);
            
            // Show notification
            showCartNotification(productTitle);
            
            // Visual feedback
            const originalText = this.textContent;
            this.textContent = '✓ Added to Cart!';
            this.style.backgroundColor = '#28a745';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '#6b3dd3';
            }, 2000);
        });
    }
});

// Log cart for debugging
function displayCart() {
    const cart = CartManager.getCart();
    console.table(cart);
    console.log(`Total items: ${CartManager.getTotalItems()}`);
}

/* ===== END CART FUNCTIONALITY ===== */
