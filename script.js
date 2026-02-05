/**
 * CANBO HOTEL - SCRIPT.JS
 * Vanilla JavaScript for Hotel Website Interactions
 */

// ============================================
// DOM ELEMENTS
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const modal = document.getElementById('roomModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const viewDetailsBtns = document.querySelectorAll('.view-details');
const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');
const successClose = document.getElementById('successClose');
const checkInInput = document.getElementById('checkIn');
const checkOutInput = document.getElementById('checkOut');

// Gallery Carousel Elements
const galleryCarousel = document.getElementById('galleryCarousel');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');
const galleryDots = document.getElementById('galleryDots');

// ============================================
// ROOM DATA
// ============================================
const roomData = {
    deluxe: {
        name: 'Deluxe Room',
        price: '15,000',
        image: 'images/room-deluxe.jpg',
        description: 'Our Deluxe Room offers the perfect blend of comfort and elegance. Featuring a plush king-size bed, modern amenities, and stunning views of the surrounding landscape, this room is ideal for couples seeking a romantic getaway.',
        features: [
            { icon: 'fa-bed', text: 'King Size Bed' },
            { icon: 'fa-user', text: '2 Guests' },
            { icon: 'fa-wifi', text: 'Free WiFi' },
            { icon: 'fa-snowflake', text: 'Air Conditioning' },
            { icon: 'fa-tv', text: 'Smart TV' },
            { icon: 'fa-coffee', text: 'Coffee Maker' }
        ]
    },
    suite: {
        name: 'Premium Suite',
        price: '28,000',
        image: 'images/room-suite.jpg',
        description: 'Indulge in luxury with our Premium Suite. This spacious accommodation features a separate living area, bedroom with panoramic waterfall views, and premium furnishings. Perfect for those seeking the ultimate in comfort and style.',
        features: [
            { icon: 'fa-bed', text: 'King Size Bed' },
            { icon: 'fa-couch', text: 'Living Area' },
            { icon: 'fa-water', text: 'Waterfall View' },
            { icon: 'fa-bath', text: 'Jacuzzi Tub' },
            { icon: 'fa-wine-glass', text: 'Mini Bar' },
            { icon: 'fa-concierge-bell', text: 'Butler Service' }
        ]
    },
    poolview: {
        name: 'Pool View Room',
        price: '22,000',
        image: 'images/room-poolview.jpg',
        description: 'Wake up to the serene sight of our infinity pool with the Pool View Room. Featuring a private balcony, direct pool access, and modern tropical decor, this room offers a refreshing retreat for relaxation seekers.',
        features: [
            { icon: 'fa-water', text: 'Pool Access' },
            { icon: 'fa-sun', text: 'Private Balcony' },
            { icon: 'fa-bed', text: 'Queen Bed' },
            { icon: 'fa-umbrella-beach', text: 'Pool Towels' },
            { icon: 'fa-cocktail', text: 'Bar Access' },
            { icon: 'fa-wifi', text: 'Free WiFi' }
        ]
    },
    family: {
        name: 'Family Room',
        price: '35,000',
        image: 'images/room-family.jpg',
        description: 'Designed with families in mind, our Family Room offers ample space with two queen beds, child-friendly amenities, and a cozy seating area. Create lasting memories with your loved ones in this comfortable retreat.',
        features: [
            { icon: 'fa-bed', text: '2 Queen Beds' },
            { icon: 'fa-users', text: '4 Guests' },
            { icon: 'fa-child', text: 'Child Friendly' },
            { icon: 'fa-gamepad', text: 'Games & Toys' },
            { icon: 'fa-utensils', text: 'Kid\'s Menu' },
            { icon: 'fa-shield-alt', text: 'Safety Features' }
        ]
    }
};

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

// Sticky Navbar Effect
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

// Close Mobile Menu
function closeMobileMenu() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// Smooth Scroll to Section
function smoothScroll(e) {
    const targetId = this.getAttribute('href');

    // Only smooth scroll for internal links
    if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const navHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = targetSection.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            closeMobileMenu();
        }
    }
    // Else let the browser handle regular links (like to wedding.html)
}

// ============================================
// MODAL FUNCTIONS
// ============================================

// Open Room Modal
function openRoomModal(roomType) {
    const room = roomData[roomType];
    if (!room) return;

    const featuresHTML = room.features.map(feature => `
        <div class="modal-feature">
            <i class="fas ${feature.icon}"></i>
            <span>${feature.text}</span>
        </div>
    `).join('');

    modalBody.innerHTML = `
        <img src="${room.image}" alt="${room.name}" class="modal-image">
        <div class="modal-info">
            <h2 class="modal-title">${room.name}</h2>
            <p class="modal-price">LKR ${room.price}<span class="per-night">/night</span></p>
            <p class="modal-description">${room.description}</p>
            <div class="modal-features">
                ${featuresHTML}
            </div>
            <a href="#booking" class="modal-cta" onclick="closeModal()">Book This Room</a>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// FORM FUNCTIONS
// ============================================

// Set Minimum Dates for Check-in/Check-out
function setMinDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };

    checkInInput.min = formatDate(today);
    checkOutInput.min = formatDate(tomorrow);
}

// Validate Email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate Phone
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// Show Error
function showError(input, errorId, message) {
    const errorElement = document.getElementById(errorId);
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Clear Error
function clearError(input, errorId) {
    const errorElement = document.getElementById(errorId);
    input.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// Validate Form
function validateForm() {
    let isValid = true;

    // Full Name
    const fullName = document.getElementById('fullName');
    if (fullName) {
        if (fullName.value.trim().length < 3) {
            showError(fullName, 'nameError', 'Please enter your full name (at least 3 characters)');
            isValid = false;
        } else {
            clearError(fullName, 'nameError');
        }
    }

    // Email
    const email = document.getElementById('email');
    if (email) {
        if (!isValidEmail(email.value)) {
            showError(email, 'emailError', 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError(email, 'emailError');
        }
    }

    // Phone
    const phone = document.getElementById('phone');
    if (phone) {
        if (!isValidPhone(phone.value)) {
            showError(phone, 'phoneError', 'Please enter a valid phone number');
            isValid = false;
        } else {
            clearError(phone, 'phoneError');
        }
    }

    // Room Type
    const roomType = document.getElementById('roomType');
    if (roomType) {
        if (!roomType.value) {
            showError(roomType, 'roomError', 'Please select a room type');
            isValid = false;
        } else {
            clearError(roomType, 'roomError');
        }
    }

    // Check-in Date
    const checkIn = document.getElementById('checkIn');
    if (checkIn) {
        if (!checkIn.value) {
            showError(checkIn, 'checkInError', 'Please select a check-in date');
            isValid = false;
        } else {
            clearError(checkIn, 'checkInError');
        }
    }

    // Check-out Date
    const checkOut = document.getElementById('checkOut');
    if (checkOut) {
        if (!checkOut.value) {
            showError(checkOut, 'checkOutError', 'Please select a check-out date');
            isValid = false;
        } else if (checkIn && new Date(checkOut.value) <= new Date(checkIn.value)) {
            showError(checkOut, 'checkOutError', 'Check-out date must be after check-in date');
            isValid = false;
        } else {
            clearError(checkOut, 'checkOutError');
        }
    }

    // Wedding Specific Validations
    const eventDate = document.getElementById('eventDate');
    if (eventDate) {
        if (!eventDate.value) {
            showError(eventDate, 'dateError', 'Please select an event date');
            isValid = false;
        } else {
            clearError(eventDate, 'dateError');
        }
    }

    return isValid;
}

// Handle Form Submit
function handleFormSubmit(e) {
    e.preventDefault();

    if (validateForm()) {
        const submitBtn = bookingForm.querySelector('.booking-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const originalText = btnText.textContent;

        // Show sending state
        btnText.textContent = 'Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(bookingForm);

        fetch("https://formspree.io/f/xdadqvbr", {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
            .then(response => {
                if (response.ok) {
                    // Show success message
                    successMessage.classList.add('active');
                    document.body.style.overflow = 'hidden';

                    // Reset form
                    bookingForm.reset();

                    // Clear all errors
                    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
                    document.querySelectorAll('.error-message').forEach(el => {
                        el.textContent = '';
                        el.classList.remove('show');
                    });
                } else {
                    return response.json().then(data => {
                        if (data.errors) {
                            alert(data.errors.map(error => error.message).join(", "));
                        } else {
                            alert("Oops! There was a problem submitting your form");
                        }
                    });
                }
            })
            .catch(error => {
                alert("Oops! There was a problem submitting your form");
            })
            .finally(() => {
                btnText.textContent = originalText;
                submitBtn.disabled = false;
            });
    }
}

// Close Success Message
function closeSuccessMessage() {
    successMessage.classList.remove('active');
    document.body.style.overflow = '';
}

// Update Check-out Min Date when Check-in Changes
function updateCheckOutMin() {
    if (checkInInput.value) {
        const checkInDate = new Date(checkInInput.value);
        const nextDay = new Date(checkInDate);
        nextDay.setDate(nextDay.getDate() + 1);
        checkOutInput.min = nextDay.toISOString().split('T')[0];

        // Clear check-out if it's before new min
        if (checkOutInput.value && new Date(checkOutInput.value) <= checkInDate) {
            checkOutInput.value = '';
        }
    }
}

// ============================================
// GALLERY CAROUSEL
// ============================================

// Gallery Carousel State
let galleryState = {
    currentIndex: 0,
    itemsPerView: 3,
    totalItems: 0,
    itemWidth: 0,
    gap: 30
};

// Initialize Gallery Carousel
function initGalleryCarousel() {
    if (!galleryCarousel) return;

    const items = galleryCarousel.querySelectorAll('.gallery-item');
    galleryState.totalItems = items.length;

    // Calculate items per view based on screen width
    updateItemsPerView();

    // Create dots
    createGalleryDots();

    // Update carousel position
    updateGalleryPosition();

    // Update button states
    updateGalleryButtons();

    // Add event listeners
    galleryPrev.addEventListener('click', slideGalleryPrev);
    galleryNext.addEventListener('click', slideGalleryNext);

    // Handle window resize
    window.addEventListener('resize', debounce(() => {
        updateItemsPerView();
        createGalleryDots();
        // Adjust current index if needed
        const maxIndex = Math.max(0, galleryState.totalItems - galleryState.itemsPerView);
        if (galleryState.currentIndex > maxIndex) {
            galleryState.currentIndex = maxIndex;
        }
        updateGalleryPosition();
        updateGalleryButtons();
    }, 250));

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    galleryCarousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    galleryCarousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleGallerySwipe();
    }, { passive: true });

    function handleGallerySwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                slideGalleryNext();
            } else {
                slideGalleryPrev();
            }
        }
    }
}

// Update items per view based on screen width
function updateItemsPerView() {
    const width = window.innerWidth;
    if (width <= 768) {
        galleryState.itemsPerView = 1;
    } else if (width <= 992) {
        galleryState.itemsPerView = 2;
    } else {
        galleryState.itemsPerView = 3;
    }
}

// Create navigation dots
function createGalleryDots() {
    if (!galleryDots) return;

    galleryDots.innerHTML = '';
    const maxIndex = Math.max(0, galleryState.totalItems - galleryState.itemsPerView);

    for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.className = 'gallery-dot' + (i === galleryState.currentIndex ? ' active' : '');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToGallerySlide(i));
        galleryDots.appendChild(dot);
    }
}

// Update dots active state
function updateGalleryDots() {
    const dots = galleryDots.querySelectorAll('.gallery-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === galleryState.currentIndex);
    });
}

// Go to specific slide
function goToGallerySlide(index) {
    const maxIndex = Math.max(0, galleryState.totalItems - galleryState.itemsPerView);
    galleryState.currentIndex = Math.max(0, Math.min(index, maxIndex));
    updateGalleryPosition();
    updateGalleryButtons();
    updateGalleryDots();
}

// Slide to previous
function slideGalleryPrev() {
    if (galleryState.currentIndex > 0) {
        galleryState.currentIndex--;
        updateGalleryPosition();
        updateGalleryButtons();
        updateGalleryDots();
    }
}

// Slide to next
function slideGalleryNext() {
    const maxIndex = Math.max(0, galleryState.totalItems - galleryState.itemsPerView);
    if (galleryState.currentIndex < maxIndex) {
        galleryState.currentIndex++;
        updateGalleryPosition();
        updateGalleryButtons();
        updateGalleryDots();
    }
}

// Update carousel position
function updateGalleryPosition() {
    const items = galleryCarousel.querySelectorAll('.gallery-item');
    if (items.length === 0) return;

    const itemWidth = items[0].offsetWidth;
    const translateX = -(galleryState.currentIndex * (itemWidth + galleryState.gap));
    galleryCarousel.style.transform = `translateX(${translateX}px)`;
}

// Update button states (enable/disable)
function updateGalleryButtons() {
    const maxIndex = Math.max(0, galleryState.totalItems - galleryState.itemsPerView);

    if (galleryPrev) {
        galleryPrev.disabled = galleryState.currentIndex === 0;
    }
    if (galleryNext) {
        galleryNext.disabled = galleryState.currentIndex >= maxIndex;
    }
}

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================

// Fade In Animation
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
}

// ============================================
// EVENT LISTENERS
// ============================================

// Document Ready
// Document Ready
document.addEventListener('DOMContentLoaded', function () {
    // Initialize
    if (checkInInput && checkOutInput) {
        setMinDates();
    }
    initScrollAnimations();
    initGalleryCarousel();

    // Navbar Scroll
    if (navbar) {
        window.addEventListener('scroll', handleNavbarScroll);
    }

    // Mobile Menu
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Navigation Links
    if (navLinks) {
        navLinks.forEach(link => {
            link.addEventListener('click', smoothScroll);
        });
    }

    // Room Details Buttons
    if (viewDetailsBtns) {
        viewDetailsBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                const roomType = this.getAttribute('data-room');
                openRoomModal(roomType);
            });
        });
    }

    // Modal Close
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Form
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleFormSubmit);
    }

    // Date Inputs
    if (checkInInput) {
        checkInInput.addEventListener('change', updateCheckOutMin);
    }

    // Success Message Close
    if (successClose) {
        successClose.addEventListener('click', closeSuccessMessage);
    }
    if (successMessage) {
        successMessage.addEventListener('click', function (e) {
            if (e.target === successMessage) {
                closeSuccessMessage();
            }
        });
    }

    // Clear errors on input
    document.querySelectorAll('.form-group input, .form-group select').forEach(input => {
        input.addEventListener('input', function () {
            this.classList.remove('error');
            const errorElement = this.parentElement.querySelector('.error-message');
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.classList.remove('show');
            }
        });
    });

    // Keyboard Navigation
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeModal();
            closeSuccessMessage();
            closeMobileMenu();
        }
    });
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimized scroll handler
const optimizedScrollHandler = throttle(handleNavbarScroll, 16);
window.addEventListener('scroll', optimizedScrollHandler);

// Preload images for better performance
function preloadImages() {
    const images = [
        'images/hero-hotel.jpg',
        'images/room-deluxe.jpg',
        'images/room-suite.jpg',
        'images/room-poolview.jpg',
        'images/room-family.jpg'
    ];

    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Scroll to Top
function initScrollTop() {
    const scrollTopBtn = document.getElementById('scrollTop');

    if (scrollTopBtn) {
        // Show/Hide button on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('active');
            } else {
                scrollTopBtn.classList.remove('active');
            }
        });

        // Scroll to top on click
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Preload on page load
window.addEventListener('load', () => {
    preloadImages();
    initScrollTop();
});
