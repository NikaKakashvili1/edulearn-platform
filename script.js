// ==================== INITIALIZATION ====================
const burger = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('header');
const authModal = document.getElementById('authModal');
const closeModal = document.getElementById('closeModal');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');

// ==================== 1. BURGER MENU ====================
burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!burger.contains(e.target) && !navMenu.contains(e.target)) {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ==================== 2. HEADER SCROLL EFFECT ====================
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// ==================== 3. SCROLL TO TOP ====================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==================== 4. INTERSECTION OBSERVER (ANIMATIONS) ====================
const animateElements = document.querySelectorAll('.animate-on-scroll');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

animateElements.forEach(el => observer.observe(el));

// ==================== 5. COOKIES (localStorage) - FIXED ====================
// ==================== 5. COOKIES (localStorage) - FIXED & CLEAN ====================
const cookieNotification = document.getElementById('cookieNotification');
const acceptCookiesBtn = document.getElementById('acceptCookies');

function initCookieNotification() {
    if (!cookieNotification) return; // უსაფრთხოებისთვის, თუ ელემენტი არ არსებობს

    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    
    if (cookiesAccepted === 'true') {
        // თუ უკვე დათანხმებულია, საერთოდ არ გამოვაჩინოთ
        cookieNotification.style.display = 'none';
    } else {
        // თუ არ არის დათანხმებული, გამოვაჩინოთ
        cookieNotification.style.display = 'block';
        cookieNotification.style.opacity = '1';
        console.log('🍪 Cookie notification showing...');
    }
}

// ფუნქციის გამოძახება გვერდის ჩატვირთვისთანავე
initCookieNotification();

// ღილაკზე დაჭერის ლოგიკა
if (acceptCookiesBtn) {
    acceptCookiesBtn.addEventListener('click', () => {
        // მეხსიერებაში შენახვა
        localStorage.setItem('cookiesAccepted', 'true');
        
        // ვიზუალური გაქრობა (Fade out)
        cookieNotification.style.transition = 'opacity 0.4s ease';
        cookieNotification.style.opacity = '0';
        
        // ფიზიკური გაქრობა 0.4 წამში
        setTimeout(() => {
            cookieNotification.style.display = 'none';
        }, 400);
        
        console.log('✅ Cookies accepted!');
    });
}
// ==================== 6. FETCH COURSES FROM API ====================
const coursesGrid = document.getElementById('coursesGrid');
const categories = ['design', 'development', 'business', 'marketing'];
const instructors = ['Dr. Sarah Johnson', 'Prof. Michael Chen', 'Emily Rodriguez', 'David Thompson', 'Lisa Anderson', 'James Wilson'];

async function fetchCourses() {
    try {
        // Fetch real data from JSONPlaceholder API (GET method with async/await)
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Transform API data into course format
        const courses = data.map((item, index) => ({
            id: item.id,
            title: item.title.split(' ').slice(0, 4).join(' ') + ' Course',
            category: categories[index % categories.length],
            price: (Math.random() * 80 + 20).toFixed(2),
            rating: (4.5 + Math.random() * 0.5).toFixed(1),
            duration: `${Math.floor(Math.random() * 8 + 4)} hours`,
            lessons: Math.floor(Math.random() * 30 + 15),
            image: getEducationImage(categories[index % categories.length], index),
            instructor: instructors[index % instructors.length],
            badge: index < 2 ? 'Bestseller' : null
        }));
        
        console.log('✅ Courses fetched from JSONPlaceholder API (GET method)');
        console.log('📊 Total courses loaded:', courses.length);
        displayCourses(courses);
    } catch (error) {
        console.error('❌ Error fetching from API:', error);
        console.log('🔄 Loading fallback courses...');
        displayCourses(generateFallbackCourses());
    }
}

// Function to get education-related images based on category
function getEducationImage(category, index) {
    const educationImages = {
        design: [
            'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
            'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400',
            'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=400'
        ],
        development: [
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
            'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400',
            'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400'
        ],
        business: [
            'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
            'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
            'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400'
        ],
        marketing: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
            'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400',
            'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400'
        ]
    };
    
    const imgs = educationImages[category] || educationImages.development;
    return imgs[index % imgs.length];
}

function generateFallbackCourses() {
    return [
        {
            id: 1,
            title: 'Complete Web Development Bootcamp',
            category: 'development',
            price: '89.99',
            rating: '4.8',
            duration: '12 hours',
            lessons: 45,
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
            instructor: 'Dr. Sarah Johnson',
            badge: 'Bestseller'
        },
        {
            id: 2,
            title: 'UI/UX Design Masterclass',
            category: 'design',
            price: '79.99',
            rating: '4.9',
            duration: '10 hours',
            lessons: 38,
            image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
            instructor: 'Emily Rodriguez',
            badge: 'Bestseller'
        },
        {
            id: 3,
            title: 'Digital Marketing Strategy',
            category: 'marketing',
            price: '69.99',
            rating: '4.7',
            duration: '8 hours',
            lessons: 32,
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
            instructor: 'David Thompson',
            badge: null
        },
        {
            id: 4,
            title: 'Business Management Essentials',
            category: 'business',
            price: '59.99',
            rating: '4.6',
            duration: '6 hours',
            lessons: 28,
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
            instructor: 'Prof. Michael Chen',
            badge: null
        },
        {
            id: 5,
            title: 'Advanced JavaScript Programming',
            category: 'development',
            price: '74.99',
            rating: '4.8',
            duration: '11 hours',
            lessons: 42,
            image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400',
            instructor: 'Lisa Anderson',
            badge: null
        },
        {
            id: 6,
            title: 'Graphic Design Fundamentals',
            category: 'design',
            price: '64.99',
            rating: '4.7',
            duration: '9 hours',
            lessons: 35,
            image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400',
            instructor: 'James Wilson',
            badge: null
        }
    ];
}

function displayCourses(courses) {
    coursesGrid.innerHTML = '';
    
    courses.forEach((course, index) => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card animate-on-scroll';
        courseCard.dataset.category = course.category;
        
        courseCard.innerHTML = `
            <div class="course-image">
                <img loading="lazy" src="" data-src="${course.image}" alt="${course.title}" class="course-img">
                ${course.badge ? `<span class="course-badge">${course.badge}</span>` : ''}
            </div>
            <div class="course-info">
                <div class="course-category">${course.category}</div>
                <h3>${course.title}</h3>
                <div class="course-meta">
                    <span>⏱️ ${course.duration}</span>
                    <span>📚 ${course.lessons} lessons</span>
                </div>
                <div class="course-footer">
                    <div class="course-price">$${course.price}</div>
                    <div class="course-rating"><span class="stars">⭐</span><span>${course.rating}</span></div>
                </div>
            </div>
        `;
        
        coursesGrid.appendChild(courseCard);
        observer.observe(courseCard);
    });
    
    // Lazy load images when they come into view
    const imgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imgObserver.unobserve(img);
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.course-img').forEach(img => {
        imgObserver.observe(img);
    });
}

// Initialize courses
fetchCourses();

// ==================== 7. CATEGORY FILTER ====================
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const category = button.dataset.category;
        const courseCards = document.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => { 
                    card.style.display = 'none'; 
                }, 300);
            }
        });
        
        console.log(`🔍 Filtered courses by: ${category}`);
    });
});

// ==================== 8. FORM VALIDATION HELPERS ====================
const validateName = (name) => /^[a-zA-Zა-ჰ\s]{2,30}$/.test(name.trim());
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
const validatePhone = (phone) => /^[\d\s\-\+\(\)]{10,}$/.test(phone.trim());
const validatePassword = (pwd) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pwd);
const validateMessage = (msg) => msg.trim().length >= 10;

const showError = (input, msg) => {
    const errorEl = input.parentElement.querySelector('.error-message');
    if (errorEl) {
        errorEl.textContent = msg;
        input.style.borderColor = 'var(--error)';
    }
};

const clearError = (input) => {
    const errorEl = input.parentElement.querySelector('.error-message');
    if (errorEl) {
        errorEl.textContent = '';
        input.style.borderColor = 'var(--border)';
    }
};

// ==================== 9. CONTACT FORM ====================
const contactForm = document.getElementById('contactForm');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const subject = document.getElementById('subject');
const message = document.getElementById('message');
const formMessage = document.getElementById('formMessage');
const togglePassword = document.getElementById('togglePassword');

// Toggle password visibility
togglePassword.addEventListener('click', (e) => {
    e.preventDefault();
    const type = password.type === 'password' ? 'text' : 'password';
    password.type = type;
    togglePassword.querySelector('span').textContent = type === 'password' ? '👁️' : '🙈';
});

// Real-time validation
[firstName, lastName].forEach(input => {
    input.addEventListener('blur', () => {
        if (!input.value.trim()) {
            showError(input, `${input === firstName ? 'First' : 'Last'} name is required`);
        } else if (!validateName(input.value)) {
            showError(input, 'Only letters allowed (2-30 chars)');
        } else {
            clearError(input);
        }
    });
});

email.addEventListener('blur', () => {
    if (!email.value.trim()) {
        showError(email, 'Email is required');
    } else if (!validateEmail(email.value)) {
        showError(email, 'Invalid email format');
    } else {
        clearError(email);
    }
});

phone.addEventListener('blur', () => {
    if (!phone.value.trim()) {
        showError(phone, 'Phone number is required');
    } else if (!validatePhone(phone.value)) {
        showError(phone, 'Minimum 10 digits required');
    } else {
        clearError(phone);
    }
});

password.addEventListener('blur', () => {
    if (!password.value) {
        showError(password, 'Password is required');
    } else if (!validatePassword(password.value)) {
        showError(password, '8+ chars: uppercase, lowercase, number');
    } else {
        clearError(password);
    }
});

subject.addEventListener('blur', () => {
    if (!subject.value) {
        showError(subject, 'Please select a subject');
    } else {
        clearError(subject);
    }
});

message.addEventListener('blur', () => {
    if (!message.value.trim()) {
        showError(message, 'Message is required');
    } else if (!validateMessage(message.value)) {
        showError(message, 'Minimum 10 characters required');
    } else {
        clearError(message);
    }
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate all fields
    if (!firstName.value.trim() || !validateName(firstName.value)) {
        showError(firstName, 'Valid first name required');
        isValid = false;
    }
    if (!lastName.value.trim() || !validateName(lastName.value)) {
        showError(lastName, 'Valid last name required');
        isValid = false;
    }
    if (!email.value.trim() || !validateEmail(email.value)) {
        showError(email, 'Valid email required');
        isValid = false;
    }
    if (!phone.value.trim() || !validatePhone(phone.value)) {
        showError(phone, 'Valid phone required');
        isValid = false;
    }
    if (!password.value || !validatePassword(password.value)) {
        showError(password, 'Valid password required');
        isValid = false;
    }
    if (!subject.value) {
        showError(subject, 'Subject required');
        isValid = false;
    }
    if (!message.value.trim() || !validateMessage(message.value)) {
        showError(message, 'Valid message required');
        isValid = false;
    }
    
    if (isValid) {
        const formData = {
            firstName: firstName.value,
            lastName: lastName.value,
            email: email.value,
            phone: phone.value,
            subject: subject.value,
            message: message.value,
            timestamp: new Date().toISOString()
        };
        
        // Save to localStorage
        const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        submissions.push(formData);
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
        
        formMessage.textContent = '✓ Thank you! Your message has been sent successfully.';
        formMessage.className = 'form-message success';
        contactForm.reset();
        
        console.log('✅ Contact form submitted:', formData);
        console.log(`📧 Total submissions: ${submissions.length}`);
        
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.className = 'form-message';
        }, 5000);
    } else {
        formMessage.textContent = '⚠ Please fix the errors above';
        formMessage.className = 'form-message error';
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.className = 'form-message';
        }, 5000);
    }
});

// ==================== 10. NEWSLETTER ====================
const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const newsletterMessage = document.getElementById('newsletterMessage');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!newsletterEmail.value.trim() || !validateEmail(newsletterEmail.value)) {
        newsletterMessage.textContent = '⚠ Please enter a valid email address';
        newsletterMessage.className = 'form-message error';
        setTimeout(() => {
            newsletterMessage.textContent = '';
            newsletterMessage.className = 'form-message';
        }, 5000);
        return;
    }
    
    const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
    
    if (subscribers.some(sub => sub.email === newsletterEmail.value)) {
        newsletterMessage.textContent = 'ℹ️ This email is already subscribed!';
        newsletterMessage.className = 'form-message error';
        setTimeout(() => {
            newsletterMessage.textContent = '';
            newsletterMessage.className = 'form-message';
        }, 5000);
        return;
    }
    
    subscribers.push({ 
        email: newsletterEmail.value, 
        timestamp: new Date().toISOString() 
    });
    localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
    
    newsletterMessage.textContent = '✓ Thanks for subscribing to our newsletter!';
    newsletterMessage.className = 'form-message success';
    newsletterForm.reset();
    
    console.log('✅ Newsletter subscription:', newsletterEmail.value);
    console.log(`📬 Total subscribers: ${subscribers.length}`);
    
    setTimeout(() => {
        newsletterMessage.textContent = '';
        newsletterMessage.className = 'form-message';
    }, 5000);
});

// ==================== 11. SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            window.scrollTo({
                top: target.offsetTop - headerHeight,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== 12. LOGIN/SIGNUP MODAL ====================
function showAuthForm(isSignup) {
    const authForm = document.getElementById('authForm');
    authForm.innerHTML = `
        <form class="auth-form" id="authFormElement">
            <h2>${isSignup ? 'Create Account' : 'Welcome Back'}</h2>
            ${isSignup ? `
                <div class="form-group">
                    <label for="authFirstName">First Name</label>
                    <input type="text" id="authFirstName" placeholder="John" required>
                    <span class="error-message"></span>
                </div>
                <div class="form-group">
                    <label for="authLastName">Last Name</label>
                    <input type="text" id="authLastName" placeholder="Doe" required>
                    <span class="error-message"></span>
                </div>
            ` : ''}
            <div class="form-group">
                <label for="authEmail">Email</label>
                <input type="email" id="authEmail" placeholder="john@example.com" required>
                <span class="error-message"></span>
            </div>
            <div class="form-group">
                <label for="authPassword">Password</label>
                <input type="password" id="authPassword" placeholder="Min. 8 characters" required>
                <span class="error-message"></span>
            </div>
            <button type="submit" class="btn-primary btn-full">
                ${isSignup ? 'Create Account' : 'Login'}
            </button>
        </form>
    `;
    
    authModal.classList.remove('hidden');
    
    const authFormElement = document.getElementById('authFormElement');
    authFormElement.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const authEmail = document.getElementById('authEmail');
        const authPassword = document.getElementById('authPassword');
        
        if (!validateEmail(authEmail.value)) {
            showError(authEmail, 'Invalid email format');
            return;
        }
        
        if (!validatePassword(authPassword.value)) {
            showError(authPassword, '8+ chars: uppercase, lowercase, number');
            return;
        }
        
        const userData = {
            firstName: document.getElementById('authFirstName')?.value || 'User',
            lastName: document.getElementById('authLastName')?.value || '',
            email: authEmail.value,
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(userData));
        
        // Update UI
        loginBtn.textContent = `👤 ${userData.firstName}`;
        signupBtn.style.display = 'none';
        
        authModal.classList.add('hidden');
        
        console.log(`✅ User ${isSignup ? 'registered' : 'logged in'}:`, userData);
        alert(`Welcome ${userData.firstName}! 🎉`);
    });
}

loginBtn.addEventListener('click', () => showAuthForm(false));
signupBtn.addEventListener('click', () => showAuthForm(true));

closeModal.addEventListener('click', () => {
    authModal.classList.add('hidden');
});

authModal.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.classList.add('hidden');
    }
});

// Check if user already logged in
window.addEventListener('load', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        loginBtn.textContent = `👤 ${user.firstName}`;
        signupBtn.style.display = 'none';
        console.log('✅ User session restored:', user.firstName);
    }
});

// ==================== FINAL LOG ====================
console.log('%c✓ EduLearn Platform Loaded Successfully! 🎓', 'color: #6C63FF; font-size: 16px; font-weight: bold');
console.log('%c✓ All Features Active:', 'color: #00b894; font-weight: bold');
console.log('  • Responsive Design (320px - 1920px)');
console.log('  • API Integration (JSONPlaceholder)');
console.log('  • Form Validation (Regex + Real-time)');
console.log('  • LocalStorage (Cookies, Auth, Newsletter)');
console.log('  • Animations (Intersection Observer)');
console.log('  • Burger Menu + Smooth Scroll');
console.log('  • Show/Hide Password');
console.log('  • Category Filter');
console.log('  • Lazy Loading Images');
console.log('  • Scroll to Top');
console.log('%c✓ Ready for Presentation! 🚀', 'color: #6C63FF; font-size: 14px; font-weight: bold');