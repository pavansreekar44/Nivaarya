// ======================================
// NIVAARYA - Civic Problem Reporting App
// Main JavaScript - HACKATHON DEMO VERSION
// ======================================

// Demo Credentials
const DEMO_CREDENTIALS = {
    username: 'admin',
    password: 'admin'
};

// DOM Ready
document.addEventListener('DOMContentLoaded', function () {
    initApp();
});

// Initialize App
function initApp() {
    initSidebar();
    initImageUpload();
    initForms();
    initSplashRedirect();
    setActiveNav();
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

        fileInput.addEventListener('change', function () {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = function (e) {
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
            removeBtn.addEventListener('click', function (e) {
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

// Form Handling - DEMO MODE (All forms work without strict validation)
function initForms() {
    // Sign Up Form - Always succeeds for demo
    const signupForm = document.querySelector('#signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function (e) {
            e.preventDefault();
            showToast('Account created successfully! 🎉');
            setTimeout(() => {
                window.location.href = 'verify.html';
            }, 1000);
        });
    }

    // Sign In Form - Demo login with admin/admin OR any credentials
    const signinForm = document.querySelector('#signinForm');
    if (signinForm) {
        signinForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const username = signinForm.querySelector('input[type="text"]')?.value || '';
            const password = signinForm.querySelector('input[type="password"]')?.value || '';

            // Check for demo credentials OR allow any non-empty login
            if ((username.toLowerCase() === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) ||
                (username.length > 0 && password.length > 0)) {
                showToast('Welcome back! 👋');
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 1000);
            } else {
                showToast('Please enter username and password', 'error');
            }
        });

        // Add demo hint
        addDemoHint(signinForm, 'Demo login: admin / admin');
    }

    // Verification Form - Always succeeds for demo (any Aadhaar/OTP works)
    const verifyForm = document.querySelector('#verifyForm');
    if (verifyForm) {
        verifyForm.addEventListener('submit', function (e) {
            e.preventDefault();
            showToast('Verification successful! ✅');
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1200);
        });

        // Add demo hint
        addDemoHint(verifyForm, 'Demo: Enter any values - verification will succeed');
    }

    // Report Form - Always succeeds for demo
    const reportForm = document.querySelector('#reportForm');
    if (reportForm) {
        reportForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const title = reportForm.querySelector('input[type="text"]')?.value || '';
            const description = reportForm.querySelector('textarea')?.value || '';

            if (title.length > 0 || description.length > 0) {
                showToast('Report submitted! 📝');
                setTimeout(() => {
                    window.location.href = 'submitted.html';
                }, 1000);
            } else {
                // Even with empty fields, submit for demo
                showToast('Report submitted! 📝');
                setTimeout(() => {
                    window.location.href = 'submitted.html';
                }, 1000);
            }
        });
    }
}

// Show Toast Notification
function showToast(message, type = 'success') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 12px 24px;
        border-radius: 25px;
        font-size: 14px;
        font-weight: 500;
        z-index: 9999;
        animation: slideDown 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;

    // Add animation keyframes
    if (!document.querySelector('#toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            @keyframes slideDown {
                from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(toast);

    // Auto remove after 2.5 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Add Demo Hint below a form
function addDemoHint(form, text) {
    const hint = document.createElement('div');
    hint.className = 'demo-hint';
    hint.innerHTML = `💡 <strong>Demo:</strong> ${text}`;
    hint.style.cssText = `
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 10px 16px;
        border-radius: 8px;
        font-size: 12px;
        margin-top: 20px;
        text-align: center;
        box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
    `;
    form.appendChild(hint);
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
    // Demo: Would connect to backend in production
}

// Category Click Handler
function openCategory(category) {
    showToast(`Selected: ${category}`);
    setTimeout(() => {
        window.location.href = `report.html?category=${encodeURIComponent(category)}`;
    }, 500);
}

// Social Login (Demo)
function socialLogin(provider) {
    showToast(`${provider} login successful! 🔐`);
    setTimeout(() => {
        window.location.href = 'home.html';
    }, 1200);
}

// Check URL Parameters
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return Object.fromEntries(params.entries());
}

// Pre-fill category if passed in URL
function prefillCategory() {
    const params = getUrlParams();
    if (params.category) {
        const titleInput = document.querySelector('#reportForm input[type="text"]');
        if (titleInput) {
            titleInput.placeholder = `Issue related to: ${params.category}`;
        }
    }
}

// Set active nav item based on current page
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        const href = item.getAttribute('href') || '';
        const itemPage = href.split('/').pop().replace('.html', '');

        if (itemPage === currentPage || (currentPage === '' && itemPage === 'home')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Pre-fill category on report page
    if (currentPage === 'report') {
        prefillCategory();
    }
}

// Logout function
function logout() {
    showToast('Logged out successfully');
    setTimeout(() => {
        window.location.href = 'landing.html';
    }, 1000);
}

// Community actions (Demo)
function joinCommunity(name) {
    showToast(`Joined ${name}! 🎉`);
}

function createCommunity() {
    showToast('Community creation coming soon! 🚀');
}
