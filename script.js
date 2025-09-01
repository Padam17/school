// Navbar Section
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navbarMenu = document.querySelector('.navbar-menu');
    
    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navbarMenu.classList.toggle('active');
        
        // Animate hamburger to X
        const bars = document.querySelectorAll('.bar');
        if (navbarMenu.classList.contains('active')) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            bars[0].style.transform = 'rotate(0) translate(0)';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'rotate(0) translate(0)';
        }
    });
    
    // Dropdown functionality
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.navbar-link');
        const menu = dropdown.querySelector('.dropdown-menu');
        const icon = dropdown.querySelector('.dropdown-icon');
        
        // For mobile
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
        
        // For desktop - handled by CSS hover
    });
    
    // Close menu when clicking on a link (except dropdown links)
    const navLinks = document.querySelectorAll('.navbar-link:not(.dropdown .navbar-link)');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbarMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
            
            // Reset hamburger icon
            const bars = document.querySelectorAll('.bar');
            bars[0].style.transform = 'rotate(0) translate(0)';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'rotate(0) translate(0)';
        });
    });
});

// Slidder
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.querySelectorAll('.indicator');
    const sliderContainer = document.querySelector('.slider-container');
    
    let currentIndex = 0;
    const slideCount = slides.length;
    let slideInterval;
    
    // Set initial position
    updateSlider();
    
    // Next button click
    nextBtn.addEventListener('click', function() {
        resetInterval();
        currentIndex = (currentIndex + 1) % slideCount;
        updateSlider();
    });
    
    // Previous button click
    prevBtn.addEventListener('click', function() {
        resetInterval();
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateSlider();
    });
    
    // Indicator click
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            resetInterval();
            currentIndex = index;
            updateSlider();
        });
    });
    
    // Start auto slide
    startInterval();
    
    // Pause on hover
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    sliderContainer.addEventListener('mouseleave', () => {
        startInterval();
    });
    
    // Update slider position and indicators
    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    
        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
    }
    
    // Start auto slide interval
    function startInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % slideCount;
            updateSlider();
        }, 5000);
    }
    
    // Reset interval when user interacts
    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
        // This ensures proper alignment after resize
        slider.style.transition = 'none';
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        setTimeout(() => {
            slider.style.transition = 'transform 0.5s ease-in-out';
        }, 10);
    });
});
//End of Slidder

// Footer 

// Set current year automatically
document.getElementById("year").textContent = new Date().getFullYear();
// End of Footer