document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const closeMobileMenu = document.querySelector('.close-mobile-menu');
    
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeMobileMenu.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    mobileMenuOverlay.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Hero Slider
    const heroSlides = document.querySelectorAll('.hero-slide');
    const prevSlideBtn = document.querySelector('.prev-slide');
    const nextSlideBtn = document.querySelector('.next-slide');
    const sliderDotsContainer = document.querySelector('.slider-dots');
    let currentSlide = 0;
    
    // Create dots
    heroSlides.forEach((slide, index) => {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        sliderDotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.slider-dot');
    
    function showSlide(index) {
        heroSlides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        heroSlides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % heroSlides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
        showSlide(currentSlide);
    }
    
    function goToSlide(index) {
        showSlide(index);
    }
    
    nextSlideBtn.addEventListener('click', nextSlide);
    prevSlideBtn.addEventListener('click', prevSlide);
    
    // Auto slide change
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    const heroSlider = document.querySelector('.hero-slider');
    heroSlider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    heroSlider.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 5000));
    
    // Product Wishlist
    const wishlistButtons = document.querySelectorAll('.product-wishlist');
    wishlistButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            
            // Update wishlist count in header
            const wishlistCount = document.querySelector('.header-icons a:nth-child(3)');
            const currentCount = parseInt(wishlistCount.getAttribute('data-count')) || 0;
            
            if (this.classList.contains('active')) {
                wishlistCount.setAttribute('data-count', currentCount + 1);
            } else {
                wishlistCount.setAttribute('data-count', currentCount - 1);
            }
        });
    });
    
    // Quick View Modal
    const quickViewButtons = document.querySelectorAll('.quick-view');
    const modalOverlay = document.querySelector('.modal-overlay');
    const quickViewModal = document.querySelector('.quick-view-modal');
    const closeModal = document.querySelector('.close-modal');
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            const productImage = productCard.querySelector('.product-image img').src;
            
            // Populate modal with product details
            const modalContent = `
                <div class="modal-image">
                    <img src="${productImage}" alt="${productName}">
                </div>
                <div class="modal-details">
                    <h2>${productName}</h2>
                    <div class="modal-price">${productPrice}</div>
                    <div class="modal-description">
                        <p>Experience luxury with this exquisite piece from our collection. Crafted with premium materials and attention to detail, this item embodies the essence of Louise Mayay's design philosophy.</p>
                        <p>Available in multiple sizes and colors to suit your personal style.</p>
                    </div>
                    <div class="modal-options">
                        <div class="option-group">
                            <h4>Size</h4>
                            <div class="size-options">
                                <div class="size-option">XS</div>
                                <div class="size-option selected">S</div>
                                <div class="size-option">M</div>
                                <div class="size-option">L</div>
                                <div class="size-option">XL</div>
                            </div>
                        </div>
                        <div class="option-group">
                            <h4>Color</h4>
                            <div class="color-options">
                                <div class="color-option selected" style="background-color: #F5F1E8;"></div>
                                <div class="color-option" style="background-color: #333333;"></div>
                                <div class="color-option" style="background-color: #D4AF37;"></div>
                            </div>
                        </div>
                        <div class="quantity-selector">
                            <h4>Quantity</h4>
                            <button class="decrease">-</button>
                            <input type="number" value="1" min="1">
                            <button class="increase">+</button>
                        </div>
                    </div>
                    <div class="modal-actions">
                        <button class="btn">Add to Cart</button>
                        <button class="btn-outline">Add to Wishlist</button>
                    </div>
                </div>
            `;
            
            quickViewModal.querySelector('.modal-content').innerHTML = modalContent;
            
            // Show modal
            modalOverlay.classList.add('active');
            quickViewModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Initialize modal functionality
            initModal();
        });
    });
    
    function initModal() {
        // Size selection
        const sizeOptions = quickViewModal.querySelectorAll('.size-option');
        sizeOptions.forEach(option => {
            option.addEventListener('click', function() {
                sizeOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
            });
        });
        
        // Color selection
        const colorOptions = quickViewModal.querySelectorAll('.color-option');
        colorOptions.forEach(option => {
            option.addEventListener('click', function() {
                colorOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
            });
        });
        
        // Quantity selector
        const quantityInput = quickViewModal.querySelector('.quantity-selector input');
        const decreaseBtn = quickViewModal.querySelector('.quantity-selector .decrease');
        const increaseBtn = quickViewModal.querySelector('.quantity-selector .increase');
        
        decreaseBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });
        
        increaseBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            quantityInput.value = value + 1;
        });
    }
    
    // Close modal
    closeModal.addEventListener('click', closeModalFunc);
    modalOverlay.addEventListener('click', closeModalFunc);
    
    function closeModalFunc() {
        modalOverlay.classList.remove('active');
        quickViewModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && quickViewModal.classList.contains('active')) {
            closeModalFunc();
        }
    });
    
    // Load products (simulated)
    function loadProducts() {
        const productsGrid = document.querySelector('.products-grid');
        
        // Sample product data
        const products = [
            {
                name: 'Silk Blouse',
                price: '$189',
                image: 'images/product-1.jpg',
                badge: 'New'
            },
            {
                name: 'Wool Coat',
                price: '$450',
                oldPrice: '$520',
                image: 'images/product-2.jpg',
                badge: 'Sale'
            },
            {
                name: 'Cashmere Sweater',
                price: '$275',
                image: 'images/product-3.jpg'
            },
            {
                name: 'Linen Dress',
                price: '$220',
                image: 'images/product-4.jpg'
            },
            {
                name: 'Leather Jacket',
                price: '$590',
                image: 'images/product-5.jpg',
                badge: 'Bestseller'
            },
            {
                name: 'Silk Scarf',
                price: '$120',
                image: 'images/product-6.jpg'
            },
            {
                name: 'Wool Trousers',
                price: '$210',
                oldPrice: '$250',
                image: 'images/product-7.jpg',
                badge: 'Sale'
            },
            {
                name: 'Cotton Shirt',
                price: '$150',
                image: 'images/product-8.jpg'
            }
        ];
        
        // Generate product cards
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            productCard.innerHTML = `
                <div class="product-image">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <div class="product-wishlist"><i class="far fa-heart"></i></div>
                    <img src="${product.image}" alt="${product.name}">
                    <a href="#" class="quick-view">Quick View</a>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-price">
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
                        ${product.price}
                    </div>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
        
        // Re-attach event listeners to new quick view buttons
        document.querySelectorAll('.quick-view').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const productCard = this.closest('.product-card');
                const productName = productCard.querySelector('h3').textContent;
                const productPrice = productCard.querySelector('.product-price').textContent;
                const productImage = productCard.querySelector('.product-image img').src;
                
                // Populate modal (same as before)
                // ...
            });
        });
    }
    
    // Load products when page loads
    loadProducts();
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            
            // Simulate submission
            this.innerHTML = '<p class="success-message">Thank you for subscribing!</p>';
        });
    }
    
    // Cart functionality
    const cartButtons = document.querySelectorAll('.btn[href="#"], .modal-actions .btn');
    const cartCount = document.querySelector('.cart-count');
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            let count = parseInt(cartCount.textContent);
            cartCount.textContent = count + 1;
            
            // Show added to cart notification
            const notification = document.createElement('div');
            notification.className = 'cart-notification';
            notification.textContent = 'Item added to cart';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        });
    });
    
    // Size guide modal (would be similar to quick view modal)
    // Filter functionality
    // Sorting functionality
    // Account login/registration
    // Checkout process
    // These would be implemented similarly with event listeners and DOM manipulation
});