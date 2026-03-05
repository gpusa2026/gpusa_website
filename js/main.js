// Good People International USA - Main JavaScript File
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    const header = document.querySelector('.header');

    // ==========================================
    // Global Header Size Tuning
    // Slightly enlarge logo/menu text across all pages.
    // ==========================================
    function tuneHeaderSizes() {
        const logoScale = window.innerWidth <= 968 ? 1.14 : 1.18;
        const menuScale = window.innerWidth <= 968 ? 1.06 : 1.08;

        const logos = document.querySelectorAll('.header .nav-logo .logo-image');
        logos.forEach(logo => {
            logo.style.removeProperty('height');
            const baseHeight = parseFloat(window.getComputedStyle(logo).height);
            if (!Number.isNaN(baseHeight) && baseHeight > 0) {
                logo.style.setProperty('height', `${Math.round(baseHeight * logoScale)}px`, 'important');
            }
        });

        const topMenuLinks = document.querySelectorAll('.header .nav-menu > li > a, .header .lang-selector');
        topMenuLinks.forEach(link => {
            link.style.removeProperty('font-size');
            const baseFontSize = parseFloat(window.getComputedStyle(link).fontSize);
            if (!Number.isNaN(baseFontSize) && baseFontSize > 0) {
                link.style.setProperty('font-size', `${(baseFontSize * menuScale).toFixed(2)}px`, 'important');
            }
        });
    }

    tuneHeaderSizes();
    let headerResizeTimer = null;
    window.addEventListener('resize', function() {
        window.clearTimeout(headerResizeTimer);
        headerResizeTimer = window.setTimeout(tuneHeaderSizes, 120);
    });

    // ==========================================
    // Mobile Navigation Toggle
    // ==========================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = navMenu.classList.contains('active') 
                ? 'rotate(-45deg) translate(-5px, 6px)' 
                : 'none';
            spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navMenu.classList.contains('active') 
                ? 'rotate(45deg) translate(-5px, -6px)' 
                : 'none';
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Don't close menu if it's a dropdown parent
            if (this.parentElement.classList.contains('has-dropdown') && window.innerWidth <= 968) {
                e.preventDefault();
                this.parentElement.classList.toggle('active');
            } else if (window.innerWidth <= 968) {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    
    // ==========================================
    // Header Scroll Effect
    // NOTE: Now handled by scroll-header.js
    // This section is kept for reference only
    // ==========================================
    console.log('Main.js loaded - scroll handling moved to scroll-header.js');
    
    
    
    // ==========================================
    // Hero Slider
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const sliderDots = document.querySelector('.slider-dots');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;
    let slideInterval;
    
    if (slides.length > 0) {
        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('slider-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });
        
        const dots = document.querySelectorAll('.slider-dot');
        
        function showSlide(n) {
            // Calculate new slide index
            const newSlide = (n + slides.length) % slides.length;
            
            // If same slide, do nothing
            if (newSlide === currentSlide) return;
            
            // Fade out current slide
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            
            // Update current slide
            currentSlide = newSlide;
            
            // Fade in new slide
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }
        
        function nextSlide() {
            showSlide(currentSlide + 1);
        }
        
        function prevSlide() {
            showSlide(currentSlide - 1);
        }
        
        function goToSlide(n) {
            showSlide(n);
            resetInterval();
        }
        
        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 6000); // Changed to 6 seconds
        }
        
        // Event listeners
        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            resetInterval();
        });
        
        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            resetInterval();
        });
        
        // Auto play - 6 seconds
        slideInterval = setInterval(nextSlide, 6000);
        
        // Pause on hover
        const sliderContainer = document.querySelector('.main-slider');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
            sliderContainer.addEventListener('mouseleave', () => resetInterval());
        }
    }
    
    
    // ==========================================
    // Smooth Scroll for Anchor Links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    
    // ==========================================
    // Scroll Animation - Fade In Elements
    // ==========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    // Exclude story-card from initial animation to avoid conflict with filters
    const animateElements = document.querySelectorAll('.focus-card, .stat-card, .team-member, .program-detail, .mvv-card, .approach-step, .recognition-item, .region-card, .country-detail, .option-card, .publication-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    
    // ==========================================
    // Story Filters (Stories Page)
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const storyCards = document.querySelectorAll('.story-card');
    
    // Initialize story cards - make sure all are visible by default
    if (storyCards.length > 0) {
        storyCards.forEach(card => {
            card.style.display = 'block';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        });
    }
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get filter category
                const category = this.getAttribute('data-category');
                
                console.log('Filtering by category:', category); // Debug log
                
                // Filter stories
                storyCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (category === 'all' || cardCategory === category) {
                        // Show matching cards
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        // Hide non-matching cards
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 400);
                    }
                });
            });
        });
    }
    
    
    // ==========================================
    // Load More Stories Button
    // ==========================================
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more stories
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'No more stories';
                this.style.opacity = '0.5';
            }, 1000);
        });
    }
    
    
    // ==========================================
    // Newsletter Form Submission
    // ==========================================
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            const button = this.querySelector('button');
            const originalText = button.textContent;
            
            // Show loading state
            button.textContent = 'Subscribing...';
            button.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                button.textContent = 'Subscribed!';
                button.style.backgroundColor = '#2ECC71';
                this.querySelector('input[type="email"]').value = '';
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                    button.style.backgroundColor = '';
                }, 2000);
            }, 1500);
        });
    }
    
    
    // ==========================================
    // Contact Form Submission
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                organization: document.getElementById('organization').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value,
                newsletter: document.getElementById('newsletter').checked
            };
            
            // Validate required fields
            if (!formData.firstName || !formData.lastName || !formData.email || !formData.subject || !formData.message) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            // Show loading state
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitButton.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Show success message
                showFormMessage('Thank you for your message! We will get back to you within 2 business days.', 'success');
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                
                // Scroll to message
                formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 2000);
        });
    }
    
    function showFormMessage(message, type) {
        if (formMessage) {
            formMessage.textContent = message;
            formMessage.className = 'form-message ' + type;
            formMessage.style.display = 'block';
            
            // Auto hide after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
    
    
    // ==========================================
    // Download Button Click Handlers
    // ==========================================
    const downloadButtons = document.querySelectorAll('.download-btn');
    
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Downloaded';
            this.disabled = true;
            this.style.backgroundColor = '#2ECC71';
            this.style.borderColor = '#2ECC71';
            this.style.color = '#fff';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                this.style.backgroundColor = '';
                this.style.borderColor = '';
                this.style.color = '';
            }, 2000);
            
            // In a real application, you would trigger an actual file download here
            console.log('Download initiated for:', this.closest('.asset-card, .publication-card')?.querySelector('h3')?.textContent || 'file');
        });
    });
    
    
    // ==========================================
    // Sticky Header on Scroll
    // ==========================================
    if (header) {
        let lastScroll = 0;

        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;

            if (currentScroll <= 0) {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
                return;
            }

            if (currentScroll > lastScroll && currentScroll > 80) {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            }

            lastScroll = currentScroll;
        });
    }


    // ==========================================
    // Counter Animation for Stats
    // ==========================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const isDecimal = target.toString().includes('.');
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = formatNumber(target);
                clearInterval(timer);
            } else {
                element.textContent = formatNumber(Math.floor(start));
            }
        }, 16);
    }
    
    function formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K+';
        }
        return num.toString() + '+';
    }
    
    // Observe stat numbers for counter animation
    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (!isNaN(number)) {
                    entry.target.textContent = '0';
                    animateCounter(entry.target, number);
                }
            }
        });
    }, { threshold: 0.5 });
    
    const statNumbers = document.querySelectorAll('.stat-number, .stat-num');
    statNumbers.forEach(stat => statObserver.observe(stat));
    
    
    // ==========================================
    // Dynamic Copyright Year
    // ==========================================
    const copyrightYear = document.querySelector('.footer-bottom p');
    // Do not override translated footer text when i18n is active.
    if (copyrightYear && !copyrightYear.hasAttribute('data-i18n')) {
        const currentYear = new Date().getFullYear();
        copyrightYear.innerHTML = '&copy; ' + currentYear + ' Good People International USA. All rights reserved.';
    }
    
    
    // ==========================================
    // Back to Top Button (Optional)
    // ==========================================
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.className = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #FD6925, #FF8A52);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        font-size: 1.2rem;
        box-shadow: 0 4px 12px rgba(253, 105, 37, 0.3);
    `;
    
    document.body.appendChild(backToTopButton);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.visibility = 'visible';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.visibility = 'hidden';
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    backToTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 8px 20px rgba(253, 105, 37, 0.4)';
    });
    
    backToTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(253, 105, 37, 0.3)';
    });
    
    
    // ==========================================
    // Social Share Functionality (Optional)
    // ==========================================
    function shareOnSocial(platform) {
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(document.title);
        
        let shareUrl = '';
        
        switch(platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                break;
        }
        
        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    }
    
    // Make share function globally available
    window.shareOnSocial = shareOnSocial;
    
    
    // ==========================================
    // Accessibility: Keyboard Navigation
    // ==========================================
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    
    // ==========================================
    // Video Showcase - YouTube iframe
    // ==========================================
    const videoCards = document.querySelectorAll('.video-card');
    
    if (videoCards.length > 0) {
        console.log('Video Showcase initialized: ' + videoCards.length + ' YouTube videos');
    }
    
    
    // ==========================================
    // Initialize All Features
    // ==========================================
    console.log('Good People International USA website initialized successfully!');
    
});


// ==========================================
// Utility Functions
// ==========================================

// Debounce function for performance optimization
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
