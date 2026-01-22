// ======================================
// NIVAARYA - Civic Problem Reporting App
// Main JavaScript
// ======================================

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// Initialize App
function initApp() {
    initSidebar();
    initImageUpload();
    initForms();
    initSplashRedirect();
}

// Splash Screen Auto-Redirect
function initSplashRedirect() {
    const splashScreen = document.querySelector('.splash-screen');
    if (splashScreen) {
        setTimeout(() => {
            window.location.href = 'pages/landing.html';
        }, 2500);
    }
}

// Sidebar Toggle
function initSidebar() {
    const menuBtn = document.querySelector('.menu-btn');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    if (menuBtn && sidebar && overlay) {
        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
}

// Image Upload Preview
function initImageUpload() {
    const imageUpload = document.querySelector('.image-upload');
    const fileInput = document.querySelector('#imageInput');
    const previewContainer = document.querySelector('.preview-container');
    const previewImage = document.querySelector('.preview-image');
    const removeBtn = document.querySelector('.preview-container .remove-btn');

    if (imageUpload && fileInput) {
        imageUpload.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    if (previewImage && previewContainer) {
                        previewImage.src = e.target.result;
                        previewContainer.classList.add('active');
                        imageUpload.style.display = 'none';
                    }
                };
                reader.readAsDataURL(this.files[0]);
            }
        });

        if (removeBtn) {
            removeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                fileInput.value = '';
                if (previewContainer) {
                    previewContainer.classList.remove('active');
                }
                imageUpload.style.display = 'flex';
            });
        }
    }
}

// Form Handling
function initForms() {
    // Sign Up Form
    const signupForm = document.querySelector('#signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate signup success
            window.location.href = 'verify.html';
        });
    }

    // Sign In Form
    const signinForm = document.querySelector('#signinForm');
    if (signinForm) {
        signinForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate signin success
            window.location.href = 'home.html';
        });
    }

    // Verification Form
    const verifyForm = document.querySelector('#verifyForm');
    if (verifyForm) {
        verifyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate verification success
            window.location.href = 'home.html';
        });
    }

    // Report Form
    const reportForm = document.querySelector('#reportForm');
    if (reportForm) {
        reportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate report submission
            window.location.href = 'submitted.html';
        });
    }
}

// Navigation Helper
function navigateTo(page) {
    window.location.href = page;
}

// Go Back
function goBack() {
    window.history.back();
}

// Search Functionality (Demo)
function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    console.log('Searching for:', query);
    // Add search logic here
}

// Category Click Handler
function openCategory(category) {
    // Navigate to report page with category
    window.location.href = `report.html?category=${encodeURIComponent(category)}`;
}

// Social Login (Demo)
function socialLogin(provider) {
    alert(`${provider} login would be implemented here`);
}

// Check URL Parameters
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return Object.fromEntries(params.entries());
}

// Set active nav item based on current page
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href') || '';
        const itemPage = href.split('/').pop().replace('.html', '');
        
        if (itemPage === currentPage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Run on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setActiveNav);
} else {
    setActiveNav();
}
