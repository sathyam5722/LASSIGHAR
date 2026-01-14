// ===== LASSI GHAR WEBSITE - MAIN JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    // ===== COMMON FUNCTIONALITY =====
    
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navbar = document.getElementById('navbar');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Change menu icon
            const icon = this.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            });
        });
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
    
    // Set active nav link based on current page
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    setActiveNavLink();
    
    // ===== HOME PAGE SPECIFIC =====
    if (document.querySelector('.hero')) {
        // Animate hero elements on scroll
        const heroElements = document.querySelectorAll('.hero-content > *');
        heroElements.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.2}s`;
            element.classList.add('fade-in-up');
        });
        
        // Animate feature cards
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('scale-in');
        });
    }
    
    // ===== MENU PAGE SPECIFIC =====
    if (document.querySelector('.category-tabs')) {
        const tabs = document.querySelectorAll('.category-tab');
        const menuSections = document.querySelectorAll('.menu-section');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Remove active class from all tabs and sections
                tabs.forEach(t => t.classList.remove('active'));
                menuSections.forEach(s => s.classList.remove('active'));
                
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Show corresponding menu section
                const category = this.getAttribute('data-category');
                document.getElementById(`${category}-menu`).classList.add('active');
            });
        });
        
        // Animate menu items
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('fade-in-up');
        });
    }
    
    // ===== GALLERY PAGE SPECIFIC =====
    if (document.querySelector('.gallery-grid')) {
        // Gallery filtering
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Show/hide gallery items based on filter
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
        
        // Gallery modal functionality
        const modal = document.getElementById('imageModal');
        const closeModal = document.querySelector('.close-modal');
        
        if (modal) {
            galleryItems.forEach(item => {
                item.addEventListener('click', function() {
                    const title = this.querySelector('h3').textContent;
                    const description = this.querySelector('p').textContent;
                    
                    modal.querySelector('#modalTitle').textContent = title;
                    modal.querySelector('#modalDescription').textContent = description;
                    modal.classList.add('active');
                });
            });
            
            // Close modal
            closeModal.addEventListener('click', function() {
                modal.classList.remove('active');
            });
            
            // Close modal when clicking outside
            window.addEventListener('click', function(event) {
                if (event.target === modal) {
                    modal.classList.remove('active');
                }
            });
            
            // Gallery navigation
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            
            if (prevBtn && nextBtn) {
                prevBtn.addEventListener('click', function() {
                    // Implement previous image functionality
                    console.log('Previous image');
                });
                
                nextBtn.addEventListener('click', function() {
                    // Implement next image functionality
                    console.log('Next image');
                });
            }
        }
    }
    
    // ===== REVIEWS PAGE SPECIFIC =====
    if (document.querySelector('.reviews-container')) {
        // Sample reviews data
        const reviewsData = [
            {
                id: 1,
                name: "Rahul Sharma",
                rating: 5,
                date: "2023-10-15",
                title: "Best Lassi in Delhi!",
                message: "I've been coming to Lassi Ghar for 10 years and the quality has never dropped. Their sweet lassi is exactly how my grandmother used to make it.",
                dish: "Sweet Lassi",
                verified: true
            },
            {
                id: 2,
                name: "Priya Patel",
                rating: 5,
                date: "2023-10-10",
                title: "Mango Lassi to die for!",
                message: "During mango season, this place is heaven. The mango lassi is made with real Alphonso mangoes, not syrup.",
                dish: "Mango Lassi",
                verified: true
            },
            {
                id: 3,
                name: "Amit Kumar",
                rating: 4,
                date: "2023-10-05",
                title: "Authentic taste",
                message: "Great traditional taste. The salted lassi with mint is perfect for digestion after a heavy meal.",
                dish: "Salted Lassi",
                verified: false
            },
            {
                id: 4,
                name: "Sunita Mehta",
                rating: 5,
                date: "2023-09-28",
                title: "Family favorite for generations",
                message: "My father used to bring me here as a child, now I bring my grandchildren. Three generations of our family have enjoyed their lassi.",
                dish: "Dry Fruit Lassi",
                verified: true
            },
            {
                id: 5,
                name: "Vikram Singh",
                rating: 5,
                date: "2023-09-20",
                title: "Worth the wait in queue",
                message: "Yes, there's often a queue, but it moves fast and the lassi is absolutely worth waiting for.",
                dish: "Rose Lassi",
                verified: true
            },
            {
                id: 6,
                name: "Neha Gupta",
                rating: 4,
                date: "2023-09-15",
                title: "Great but crowded",
                message: "The lassi is excellent, especially the dry fruit version. The only downside is it gets very crowded on weekends.",
                dish: "Dry Fruit Lassi",
                verified: false
            }
        ];
        
        // Display reviews
        function displayReviews() {
            const container = document.getElementById('reviewsContainer');
            if (!container) return;
            
            container.innerHTML = '';
            
            reviewsData.forEach(review => {
                const reviewElement = document.createElement('div');
                reviewElement.className = 'review-card fade-in-up';
                reviewElement.innerHTML = `
                    <div class="review-header">
                        <div class="reviewer-info">
                            <h3>${review.name}</h3>
                            ${review.verified ? '<span class="verified-badge"><i class="fas fa-check-circle"></i> Verified</span>' : ''}
                        </div>
                        <div class="review-stars">
                            ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
                            ${review.rating < 5 ? '<i class="far fa-star"></i>'.repeat(5 - review.rating) : ''}
                        </div>
                    </div>
                    <div class="review-title">${review.title}</div>
                    <p class="review-message">${review.message}</p>
                    <div class="review-footer">
                        <span class="review-date"><i class="far fa-calendar"></i> ${review.date}</span>
                        ${review.dish ? `<span class="review-dish"><i class="fas fa-utensils"></i> ${review.dish}</span>` : ''}
                    </div>
                `;
                container.appendChild(reviewElement);
            });
            
            // Initialize slider
            initReviewSlider();
        }
        
        // Star rating functionality
        const stars = document.querySelectorAll('.star');
        const ratingValue = document.getElementById('ratingValue');
        
        if (stars.length > 0 && ratingValue) {
            stars.forEach(star => {
                star.addEventListener('click', function() {
                    const value = parseInt(this.getAttribute('data-value'));
                    ratingValue.value = value;
                    
                    stars.forEach(s => {
                        const sValue = parseInt(s.getAttribute('data-value'));
                        if (sValue <= value) {
                            s.innerHTML = '<i class="fas fa-star"></i>';
                            s.classList.add('active');
                        } else {
                            s.innerHTML = '<i class="far fa-star"></i>';
                            s.classList.remove('active');
                        }
                    });
                });
                
                // Hover effect
                star.addEventListener('mouseover', function() {
                    const value = parseInt(this.getAttribute('data-value'));
                    
                    stars.forEach(s => {
                        const sValue = parseInt(s.getAttribute('data-value'));
                        if (sValue <= value) {
                            s.innerHTML = '<i class="fas fa-star"></i>';
                        } else {
                            s.innerHTML = '<i class="far fa-star"></i>';
                        }
                    });
                });
                
                star.addEventListener('mouseout', function() {
                    const currentValue = parseInt(ratingValue.value);
                    
                    stars.forEach(s => {
                        const sValue = parseInt(s.getAttribute('data-value'));
                        if (sValue <= currentValue) {
                            s.innerHTML = '<i class="fas fa-star"></i>';
                        } else {
                            s.innerHTML = '<i class="far fa-star"></i>';
                        }
                    });
                });
            });
        }
        
        // Review form submission
        const reviewForm = document.getElementById('reviewForm');
        if (reviewForm) {
            reviewForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('reviewerName').value;
                const rating = parseInt(ratingValue.value);
                const message = document.getElementById('reviewMessage').value;
                const title = document.getElementById('reviewTitle').value || 'Great Experience';
                
                if (!name || rating === 0 || !message) {
                    showNotification('Please fill in all required fields', 'error');
                    return;
                }
                
                // Create new review object
                const newReview = {
                    id: reviewsData.length + 1,
                    name: name,
                    rating: rating,
                    date: new Date().toISOString().split('T')[0],
                    title: title,
                    message: message,
                    verified: false
                };
                
                // Add to reviews array
                reviewsData.unshift(newReview);
                
                // Refresh display
                displayReviews();
                
                // Reset form
                this.reset();
                ratingValue.value = 0;
                stars.forEach(star => {
                    star.innerHTML = '<i class="far fa-star"></i>';
                    star.classList.remove('active');
                });
                
                // Show success message
                showNotification('Thank you for your review! It will be displayed after moderation.', 'success');
            });
        }
        
        // Review slider functionality
        function initReviewSlider() {
            const container = document.getElementById('reviewsContainer');
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            if (!container || !prevBtn || !nextBtn) return;
            
            let currentSlide = 0;
            const slidesPerView = window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 3;
            const cardWidth = container.querySelector('.review-card')?.offsetWidth + 30 || 350;
            
            function updateSlider() {
                container.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
                
                // Update button states
                prevBtn.disabled = currentSlide === 0;
                nextBtn.disabled = currentSlide >= reviewsData.length - slidesPerView;
            }
            
            nextBtn.addEventListener('click', function() {
                if (currentSlide < reviewsData.length - slidesPerView) {
                    currentSlide++;
                    updateSlider();
                }
            });
            
            prevBtn.addEventListener('click', function() {
                if (currentSlide > 0) {
                    currentSlide--;
                    updateSlider();
                }
            });
            
            // Update on window resize
            window.addEventListener('resize', updateSlider);
            
            // Initialize
            updateSlider();
        }
        
        // Initialize reviews
        displayReviews();
    }
    
    // ===== CONTACT PAGE SPECIFIC =====
    if (document.querySelector('.contact-form')) {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const name = document.getElementById('contactName').value;
                const email = document.getElementById('contactEmail').value;
                const subject = document.getElementById('contactSubject').value;
                const message = document.getElementById('contactMessage').value;
                
                // Simple validation
                if (!name || !email || !subject || !message) {
                    showNotification('Please fill in all required fields', 'error');
                    return;
                }
                
                // Show success message
                showNotification(`Thank you ${name}! Your message has been sent successfully. We will respond to ${email} within 24 hours.`, 'success');
                
                // Reset form
                this.reset();
            });
            
            // Form validation on blur
            const inputs = contactForm.querySelectorAll('input[required], textarea[required], select[required]');
            
            inputs.forEach(input => {
                input.addEventListener('blur', function() {
                    if (!this.value.trim()) {
                        this.classList.add('error');
                    } else {
                        this.classList.remove('error');
                    }
                });
                
                input.addEventListener('input', function() {
                    if (this.value.trim()) {
                        this.classList.remove('error');
                    }
                });
            });
        }
    }
    
    // ===== NOTIFICATION SYSTEM =====
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #388E3C, #4CAF50)' : 'linear-gradient(135deg, #D32F2F, #F44336)'};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 10000;
            animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
    
    // ===== ANIMATIONS ON SCROLL =====
    const animatedElements = document.querySelectorAll('.fade-in-up, .scale-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // ===== INITIALIZE ALL ANIMATIONS =====
    function initializeAnimations() {
        // Add animation delays to elements
        const elements = document.querySelectorAll('.feature-card, .preview-item, .menu-item, .gallery-item, .value-card');
        
        elements.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.1}s`;
        });
    }
    
    initializeAnimations();
});

// ===== HELPER FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}