// Enhanced JavaScript with Premium Animations

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== MOBILE MENU TOGGLE =====
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const menuLines = document.querySelectorAll('.menu-line');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
            
            // Animate hamburger to X
            if (navLinks.classList.contains('active')) {
                menuLines[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                menuLines[1].style.opacity = '0';
                menuLines[2].style.transform = 'rotate(-45deg) translate(8px, -8px)';
            } else {
                menuLines[0].style.transform = 'none';
                menuLines[1].style.opacity = '1';
                menuLines[2].style.transform = 'none';
            }
            
            // Animate nav links
            if (navLinks.classList.contains('active')) {
                const links = navLinks.querySelectorAll('.nav-link');
                links.forEach((link, index) => {
                    link.style.animationDelay = `${index * 0.1}s`;
                    link.classList.add('animate-on-scroll');
                });
            }
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.navbar') && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
            menuLines[0].style.transform = 'none';
            menuLines[1].style.opacity = '1';
            menuLines[2].style.transform = 'none';
        }
    });
    
    // ===== SMOOTH SCROLLING WITH PARALLAX =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                    menuLines[0].style.transform = 'none';
                    menuLines[1].style.opacity = '1';
                    menuLines[2].style.transform = 'none';
                }
                
                // Calculate scroll position with header offset
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                
                // Smooth scroll with easing
                const startPosition = window.pageYOffset;
                const distance = targetPosition - headerHeight - startPosition;
                const duration = 1000;
                let start = null;
                
                function animation(currentTime) {
                    if (start === null) start = currentTime;
                    const timeElapsed = currentTime - start;
                    const progress = Math.min(timeElapsed / duration, 1);
                    
                    // Custom easing function
                    const easeOutQuart = t => 1 - Math.pow(1 - t, 4);
                    const run = easeOutQuart(progress);
                    
                    window.scrollTo(0, startPosition + distance * run);
                    
                    if (timeElapsed < duration) {
                        requestAnimationFrame(animation);
                    }
                }
                
                requestAnimationFrame(animation);
            }
        });
    });
    
    // ===== STATS COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumber = entry.target;
                    const target = parseInt(statNumber.getAttribute('data-count'));
                    const duration = 2000;
                    const increment = target / (duration / 16);
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            statNumber.textContent = target + (statNumber.textContent.includes('%') ? '%' : '+');
                            clearInterval(timer);
                        } else {
                            statNumber.textContent = Math.floor(current) + (statNumber.textContent.includes('%') ? '%' : '+');
                        }
                    }, 16);
                    
                    observer.unobserve(statNumber);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => observer.observe(stat));
    }
    
    // ===== FLOATING CARDS ANIMATION =====
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach(card => {
        // Add random animation delays
        const randomDelay = Math.random() * 2;
        card.style.animationDelay = `${randomDelay}s`;
        
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(5deg)';
            this.style.zIndex = '100';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.zIndex = '2';
        });
    });
    
    // ===== FORM SUBMISSION WITH ANIMATION =====
    const auditForm = document.getElementById('auditForm');
    
    if (auditForm) {
        auditForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = `
                <i class="fas fa-spinner fa-spin"></i>
                <span>Processing...</span>
            `;
            submitBtn.disabled = true;
            
            // Simulate API call with animation
            setTimeout(() => {
                // Success animation
                submitBtn.innerHTML = `
                    <i class="fas fa-check"></i>
                    <span>Successfully Submitted!</span>
                `;
                submitBtn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
                
                // Show success notification
                showNotification('🎉 Thank you! Your free SEO audit request has been received. We\'ll contact you within 24 hours.', 'success');
                
                // Reset form after delay
                setTimeout(() => {
                    auditForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 3000);
                
            }, 2000);
        });
        
        // Form input animations
        const formInputs = auditForm.querySelectorAll('input, select');
        
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'translateY(-5px)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'translateY(0)';
            });
        });
    }
    
    // ===== SCROLL ANIMATIONS WITH INTERSECTION OBSERVER =====
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Add staggered animation for child elements
                if (entry.target.classList.contains('features-grid') || 
                    entry.target.classList.contains('services-grid') ||
                    entry.target.classList.contains('pricing-grid') ||
                    entry.target.classList.contains('testimonials-grid')) {
                    
                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        child.style.transitionDelay = `${index * 0.2}s`;
                        child.classList.add('animate-on-scroll');
                        child.classList.add('animated');
                    });
                }
                
                elementObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    animatedElements.forEach(element => {
        elementObserver.observe(element);
    });
    
    // ===== BACK TO TOP BUTTON =====
    const backToTop = document.querySelector('.back-to-top');
    
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== ACTIVE NAV LINK ON SCROLL =====
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');
    
    function setActiveNavLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const headerHeight = document.querySelector('header').offsetHeight;
            
            if (window.scrollY >= (sectionTop - headerHeight - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            const href = item.getAttribute('href');
            if (href === `#${current}` || (current === 'home' && href === '#')) {
                item.classList.add('active');
                item.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    item.style.animation = '';
                }, 500);
            }
        });
    }
    
    // Throttle scroll events
    let scrollTimer;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(setActiveNavLink, 50);
    });
    
    setActiveNavLink(); // Initial call
    
    // ===== NOTIFICATION SYSTEM =====
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.custom-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `custom-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close"><i class="fas fa-times"></i></button>
            </div>
        `;
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .custom-notification {
                position: fixed;
                top: 100px;
                right: 30px;
                background: linear-gradient(135deg, #2D3047, #1A1A2E);
                color: white;
                padding: 20px;
                border-radius: 15px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                z-index: 9999;
                transform: translateX(150%);
                transition: transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                max-width: 400px;
                border-left: 4px solid ${type === 'success' ? '#4CAF50' : '#6C63FF'};
                backdrop-filter: blur(10px);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 15px;
            }
            
            .notification-content i:first-child {
                font-size: 24px;
                color: ${type === 'success' ? '#4CAF50' : '#6C63FF'};
            }
            
            .notification-content span {
                flex: 1;
                font-size: 14px;
                line-height: 1.5;
            }
            
            .notification-close {
                background: transparent;
                border: none;
                color: rgba(255,255,255,0.5);
                cursor: pointer;
                font-size: 16px;
                transition: color 0.3s ease;
                padding: 5px;
            }
            
            .notification-close:hover {
                color: white;
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.transform = 'translateX(150%)';
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 600);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(150%)';
                setTimeout(() => {
                    notification.remove();
                    style.remove();
                }, 600);
            }
        }, 5000);
    }
    
    // ===== RIPPLE BUTTON EFFECT =====
    const buttons = document.querySelectorAll('.cta-button, .service-btn, .pricing-btn, .submit-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            // Add ripple animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            
            this.appendChild(ripple);
            document.head.appendChild(style);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
                style.remove();
            }, 600);
        });
    });
    
    // ===== HOVER EFFECTS FOR CARDS =====
    const cards = document.querySelectorAll('.feature-card, .service-card, .pricing-card, .testimonial-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const glow = this.querySelector('.feature-glow, .service-glow, .pricing-glow, .testimonial-glow');
            if (glow) {
                glow.style.opacity = '0.3';
                glow.style.transform = 'scale(1.2)';
            }
            
            // Add floating effect
            this.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
        
        card.addEventListener('mouseleave', function() {
            const glow = this.querySelector('.feature-glow, .service-glow, .pricing-glow, .testimonial-glow');
            if (glow) {
                glow.style.opacity = '0';
                glow.style.transform = 'scale(1)';
            }
        });
    });
    
    // ===== PARALLAX SCROLLING EFFECT =====
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.bg-circle, .bg-shape');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.1 + (index * 0.02);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // ===== TYPING EFFECT FOR HERO TEXT =====
    const heroTitle = document.querySelector('.hero-title');
    
    if (heroTitle && window.innerWidth > 768) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Start typing when hero section is in view
        const heroObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setTimeout(typeWriter, 500);
                heroObserver.unobserve(entries[0].target);
            }
        }, { threshold: 0.5 });
        
        heroObserver.observe(document.querySelector('.hero'));
    }
    
    // ===== PRELOADER (Optional) =====
    // Uncomment to add a preloader
    /*
    window.addEventListener('load', () => {
        const preloader = document.createElement('div');
        preloader.id = 'preloader';
        preloader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--bg-gradient-1);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        `;
        
        preloader.innerHTML = `
            <div class="loader">
                <div class="loader-circle"></div>
                <div class="loader-text">Loading Stackly...</div>
            </div>
        `;
        
        document.body.appendChild(preloader);
        
        // Add loader styles
        const loaderStyle = document.createElement('style');
        loaderStyle.textContent = `
            .loader-circle {
                width: 80px;
                height: 80px;
                border: 5px solid rgba(255,255,255,0.1);
                border-top-color: #6C63FF;
                border-radius: 50%;
                animation: rotate 1s linear infinite;
            }
            
            .loader-text {
                margin-top: 20px;
                color: white;
                font-size: 18px;
                font-weight: 600;
                letter-spacing: 2px;
                animation: pulse 2s infinite;
            }
        `;
        
        document.head.appendChild(loaderStyle);
        
        // Remove preloader after 2 seconds
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.remove();
                loaderStyle.remove();
            }, 500);
        }, 2000);
    });
    */
    
    // ===== SOCIAL LINKS ANIMATION =====
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'rotate(360deg) scale(1.2)';
            icon.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
        
        link.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'rotate(0deg) scale(1)';
        });
    });
    
    // ===== DYNAMIC YEAR IN FOOTER =====
    const yearElement = document.querySelector('footer .copyright');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
    
    // ===== KEYBOARD SHORTCUTS =====
    document.addEventListener('keydown', (e) => {
        // Ctrl + / to focus search (for demo purposes)
        if (e.ctrlKey && e.key === '/') {
            e.preventDefault();
            showNotification('🔍 Search shortcut activated. In a full implementation, this would open search.', 'info');
        }
        
        // Escape to close modals/menus
        if (e.key === 'Escape') {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
                menuLines[0].style.transform = 'none';
                menuLines[1].style.opacity = '1';
                menuLines[2].style.transform = 'none';
            }
        }
    });
    
    // ===== THEME TOGGLE (Optional) =====
    // Uncomment to add theme toggle
    /*
    const themeToggle = document.createElement('button');
    themeToggle.id = 'themeToggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--gradient-primary);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        z-index: 998;
        box-shadow: var(--glow-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        transition: var(--transition-smooth);
    `;
    
    document.body.appendChild(themeToggle);
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        if (document.body.classList.contains('light-theme')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.style.background = 'linear-gradient(135deg, #FFD700, #FFA500)';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.style.background = 'var(--gradient-primary)';
        }
    });
    */
    
    console.log('🚀 Stackly Website Initialized Successfully!');
});

// ===== UTILITY FUNCTIONS =====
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

// ===== BROWSER COMPATIBILITY CHECK =====
(function browserCheck() {
    const isIE = /*@cc_on!@*/false || !!document.documentMode;
    if (isIE) {
        showNotification('⚠️ For the best experience, please use a modern browser like Chrome, Firefox, or Edge.', 'info');
    }
})();