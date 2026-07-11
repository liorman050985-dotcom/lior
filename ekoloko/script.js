// Smooth scroll to sections
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    // Login Form
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (username && password) {
                showAlert('התחברות בוצעה בהצלחה! ברוכים הבאים ל' + username, 'success');
                loginForm.reset();
            } else {
                showAlert('אנא מלא את כל השדות', 'error');
            }
        });
    }

    // Signup Form
    const signupForm = document.querySelector('.signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const firstName = document.getElementById('first-name').value;
            const username = document.getElementById('new-username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('new-password').value;
            const birthdate = document.getElementById('birthdate').value;

            // Validation
            if (!firstName || !username || !email || !password || !birthdate) {
                showAlert('אנא מלא את כל השדות', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showAlert('אנא הכנס דוא"ל תקין', 'error');
                return;
            }

            if (password.length < 6) {
                showAlert('הסיסמה חייבת להכיל לפחות 6 תווים', 'error');
                return;
            }

            // Simulate account creation
            showAlert('חשבון נוצר בהצלחה! ברוכים הבאים ' + firstName + '! 🎉', 'success');
            signupForm.reset();
            setTimeout(() => {
                scrollToSection('login');
            }, 1500);
        });
    }

    // Contact Form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const inputs = contactForm.querySelectorAll('input, textarea');
            let allFilled = true;

            inputs.forEach(input => {
                if (!input.value) {
                    allFilled = false;
                }
            });

            if (allFilled) {
                showAlert('ההודעה נשלחה בהצלחה! תודה על פנייתך 📨', 'success');
                contactForm.reset();
            } else {
                showAlert('אנא מלא את כל השדות', 'error');
            }
        });
    }

    // Add event listeners to game buttons
    const gameButtons = document.querySelectorAll('.game-card .btn-small');
    gameButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const gameName = this.closest('.game-card').querySelector('h3').textContent;
            showAlert('המשחק "' + gameName + '" עומד להתחיל... 🎮', 'success');
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // Lazy load animation for cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards
    document.querySelectorAll('.about-card, .game-card, .feature-item').forEach(card => {
        observer.observe(card);
    });
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Alert function
function showAlert(message, type = 'info') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;

    if (type === 'success') {
        alert.style.backgroundColor = '#27AE60';
        alert.style.color = 'white';
    } else if (type === 'error') {
        alert.style.backgroundColor = '#E74C3C';
        alert.style.color = 'white';
    } else {
        alert.style.backgroundColor = '#3498DB';
        alert.style.color = 'white';
    }

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

// Add animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .character {
        will-change: transform;
    }
`;

document.head.appendChild(style);

// Log page performance
window.addEventListener('load', function() {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Ekoloko loaded in ' + pageLoadTime + 'ms');
    console.log('🌿 ברוכים הבאים לאקולוקו!');
});