// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active navigation state
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => {
                l.style.fontWeight = '500';
                l.style.borderBottom = 'none';
            });
            
            // Add active state to clicked link
            this.style.fontWeight = '700';
            this.style.borderBottom = '3px solid #2196F3';
        });
    });

    // Button click handlers
    const buttons = document.querySelectorAll('.nav-right button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('খুঁজুন')) {
                console.log('Search button clicked');
                alert('Search functionality would open here');
            } else if (buttonText.includes('ই-পেপার')) {
                console.log('E-paper button clicked');
                alert('E-paper would open here');
            } else if (buttonText.includes('Eng')) {
                console.log('Language switch clicked');
                alert('Language switch functionality would work here');
            } else if (buttonText.includes('Login')) {
                console.log('Login button clicked');
                alert('Login page would open here');
            } /*else if (buttonText.includes('☰')) {
                console.log('Menu button clicked');
                alert('Mobile menu would open here');
            }*/
        });
    });

    // News card click tracking
    const newsHeadings = document.querySelectorAll('.news-content h2, .side-news-content h3, .special-heading');
    newsHeadings.forEach(heading => {
        heading.addEventListener('click', function() {
            console.log('News clicked:', this.textContent);
            // In a real application, this would navigate to the article page
            alert('Article would open: ' + this.textContent.substring(0, 50) + '...');
        });
    });

    // Image lazy loading enhancement
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s';
                
                // Simulate loading
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 100);
                
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Scroll to top functionality
    let lastScrollTop = 0;
    const navbar = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Add scroll-to-top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: #2196F3;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollTopBtn);

    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    // Scroll to top on button click
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effect enhancement for scroll button
    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#1976d2f9';
        this.style.transform = 'scale(1.1)';
    });

    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#2196F3';
        this.style.transform = 'scale(1)';
    });

    // Performance: Debounce scroll events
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

    // Apply debounce to scroll events
    const debouncedScroll = debounce(function() {
        console.log('Scroll event processed');
    }, 100);

    window.addEventListener('scroll', debouncedScroll);

    // Console log for successful load
    console.log('Prothom Alo clone loaded successfully!');
    console.log('All interactive features are working.');
});

// Additional utility functions
function openMenu() {
    window.location.href = "menu.html";
}


// Function to format time ago
function timeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " বছর আগে";
    
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " মাস আগে";
    
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " দিন আগে";
    
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " ঘন্টা আগে";
    
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " মিনিট আগে";
    
    return "এখনই";
}

// Function to handle external link clicks
function handleExternalLinks() {
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const url = this.getAttribute('href');
            window.open(url, '_blank');
        });
    });
}

// Initialize external links handler
handleExternalLinks();