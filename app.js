/* ==========================================================================
   PORTFOLIO LOGIC ENGINE - YOGA MOORTHY S
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // 1. Loader & Page Entry
    initLoader();
    
    // 2. Custom Theme Toggle (Dark/Light)
    initTheme();
    
    // 3. Navigation & Hamburger Menu
    initNavigation();
    
    // 4. Custom Cursor
    initCustomCursor();
    
    // 5. Scroll Indicators & Back To Top
    initScrollEffects();
    
    // 6. Typewriter Effect
    initTypewriter();
    
    // 7. Interactive Canvas Particle Background
    initParticles();
    
    // 8. GSAP & AOS Animations
    initAnimations();
    
    // 9. Project Filtering
    initProjectFilters();
    
    // 10. Statistical Counters (Intersection Observer)
    initStatsCounter();
    
    // 11. Contact Form Handler
    initContactForm();
}

/* ==========================================================================
   1. LOADER FUNCTIONALITY
   ========================================================================== */
function initLoader() {
    const loader = document.getElementById('loading-screen');
    if (loader) {
        const hideLoader = () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }, 600); // Small delay for visual satisfaction
        };
        
        if (document.readyState === 'complete') {
            hideLoader();
        } else {
            window.addEventListener('load', hideLoader);
        }
    }
}

/* ==========================================================================
   2. THEME SYSTEM (DARK / LIGHT MODE)
   ========================================================================== */
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const toggleIcon = themeToggle ? themeToggle.querySelector('i') : null;
    const body = document.body;
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        if (toggleIcon) {
            toggleIcon.className = 'fas fa-sun';
        }
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
        if (toggleIcon) {
            toggleIcon.className = 'fas fa-moon';
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('dark-theme')) {
                body.classList.replace('dark-theme', 'light-theme');
                localStorage.setItem('theme', 'light');
                if (toggleIcon) toggleIcon.className = 'fas fa-sun';
            } else {
                body.classList.replace('light-theme', 'dark-theme');
                localStorage.setItem('theme', 'dark');
                if (toggleIcon) toggleIcon.className = 'fas fa-moon';
            }
        });
    }
}

/* ==========================================================================
   3. NAVIGATION & RESPONSIVE MENU
   ========================================================================== */
function initNavigation() {
    const header = document.querySelector('.header');
    const hamburger = document.getElementById('hamburger-menu');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Sticky header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });
    
    // Toggle Mobile Menu
    if (hamburger && navbar) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navbar.classList.toggle('active');
        });
    }
    
    // Close mobile menu on nav link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navbar) {
                hamburger.classList.remove('active');
                navbar.classList.remove('active');
            }
        });
    });
    
    // Active Link Highlighting with Intersection Observer
    const sections = document.querySelectorAll('section');
    const navObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger near middle of viewport
        threshold: 0
    };
    
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);
    
    sections.forEach(section => navObserver.observe(section));
}

/* ==========================================================================
   4. CUSTOM CURSOR
   ========================================================================== */
function initCustomCursor() {
    const dot = document.querySelector('.custom-cursor-dot');
    const outline = document.querySelector('.custom-cursor-outline');
    
    if (!dot || !outline) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Dot follows instantly
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
    });
    
    // Animation loop for outline trailing lag (Interpolation)
    function animateOutline() {
        const speed = 0.15; // Speed multiplier for trailing lag
        outlineX += (mouseX - outlineX) * speed;
        outlineY += (mouseY - outlineY) * speed;
        
        outline.style.left = `${outlineX}px`;
        outline.style.top = `${outlineY}px`;
        
        requestAnimationFrame(animateOutline);
    }
    animateOutline();
    
    // Hover Effects on interactive elements
    const hoverables = document.querySelectorAll('a, button, input, textarea, .filter-btn, .project-card, .cert-card, .details-card');
    
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            dot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            dot.style.backgroundColor = 'var(--primary)';
            outline.style.width = '55px';
            outline.style.height = '55px';
            outline.style.borderColor = 'var(--primary)';
        });
        
        el.addEventListener('mouseleave', () => {
            dot.style.transform = 'translate(-50%, -50%) scale(1)';
            dot.style.backgroundColor = 'var(--secondary)';
            outline.style.width = '36px';
            outline.style.height = '36px';
            outline.style.borderColor = 'var(--secondary)';
        });
    });
}

/* ==========================================================================
   5. SCROLL EFFECTS & BACK TO TOP
   ========================================================================== */
function initScrollEffects() {
    const progress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    const currentYear = document.getElementById('current-year');
    
    // Set dynamic current year in footer
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
    
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // 1. Scroll Progress Bar Width
        if (progress && totalHeight > 0) {
            const progressPercent = (window.scrollY / totalHeight) * 100;
            progress.style.width = `${progressPercent}%`;
        }
        
        // 2. Back To Top Visibility
        if (backToTopBtn) {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });
    
    // Back to top click event
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/* ==========================================================================
   6. TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
    const textElement = document.querySelector('.typing-text');
    if (!textElement) return;
    
    const words = ["AI Developer", "Cloud Enthusiast", "UI/UX Designer", "Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Delete faster
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Natural typing speed
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 2000; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Small pause before typing next word
        }
        
        setTimeout(type, typingSpeed);
    }
    
    type();
}

/* ==========================================================================
   7. FLOATING CANVAS PARTICLES
   ========================================================================== */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    
    // Canvas dimensions setup
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Mouse coordinates tracker
    let mouse = {
        x: null,
        y: null,
        radius: 120
    };
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Particle Class
    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }
        
        // Render particle
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        
        // Update velocity, positions, boundary checks and mouse interactions
        update() {
            // Screen boundary check
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }
            
            // Mouse proximity interactions (particles shift slightly away)
            if (mouse.x !== null && mouse.y !== null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx*dx + dy*dy);
                
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    const forceX = (dx / distance) * force * 3;
                    const forceY = (dy / distance) * force * 3;
                    
                    this.x -= forceX;
                    this.y -= forceY;
                }
            }
            
            // Standard linear movement
            this.x += this.directionX;
            this.y += this.directionY;
            
            this.draw();
        }
    }
    
    // Populate particle cache
    function init() {
        particlesArray = [];
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 18000);
        
        // Define clean colors matching primary (#2563EB), secondary (#06B6D4), and accent (#8B5CF6)
        const colors = [
            'rgba(37, 99, 235, 0.4)', // Royal Blue
            'rgba(6, 182, 212, 0.4)',  // Cyan
            'rgba(139, 92, 246, 0.3)'  // Purple
        ];
        
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            let color = colors[Math.floor(Math.random() * colors.length)];
            
            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }
    
    // Connect particles in proximity with gradient lines
    function connect() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx*dx + dy*dy);
                
                if (distance < 110) {
                    opacityValue = 1 - (distance / 110);
                    ctx.strokeStyle = `rgba(148, 163, 184, ${opacityValue * 0.15})`; // slate-400
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
        requestAnimationFrame(animate);
    }
    
    init();
    animate();
    
    // Recalculate on screen dimensions changes
    window.addEventListener('resize', () => {
        init();
    });
}

/* ==========================================================================
   8. GSAP ENTRY & AOS INITS
   ========================================================================== */
function initAnimations() {
    // Initialize AOS scroll transitions
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-in-out',
            offset: 120
        });
    }
    
    // Check if GSAP is loaded and run entry sequences
    if (typeof gsap !== 'undefined') {
        const runTimeline = () => {
            setTimeout(() => {
                const tl = gsap.timeline();
                
                tl.from('.header', {
                    y: -100,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out'
                })
                .from('.welcome-tag', {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out'
                }, '-=0.4')
                .from('.hero-title', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out'
                }, '-=0.4')
                .from('.hero-subtitle', {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out'
                }, '-=0.4')
                .from('.hero-description', {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out'
                }, '-=0.4')
                .from('.hero-buttons', {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out'
                }, '-=0.4')
                .from('.hero-socials a', {
                    scale: 0,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 0.5,
                    ease: 'back.out(1.7)'
                }, '-=0.4')
                .from('.hero-image-wrapper', {
                    scale: 0.8,
                    opacity: 0,
                    duration: 1.2,
                    ease: 'elastic.out(1, 0.75)'
                }, '-=1.2');
            }, 700);
        };

        if (document.readyState === 'complete') {
            runTimeline();
        } else {
            window.addEventListener('load', runTimeline);
        }
    }
}

/* ==========================================================================
   9. PROJECT FILTERING GRID
   ========================================================================== */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger reflow for transition triggers
                    card.offsetHeight;
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    // Delay hiding element until transition ends
                    setTimeout(() => {
                        if (card.style.opacity === '0') {
                            card.style.display = 'none';
                        }
                    }, 400);
                }
            });
        });
    });
}

/* ==========================================================================
   10. INTERACTIVE STATISTICS COUNTER
   ========================================================================== */
function initStatsCounter() {
    const statsGrid = document.querySelector('.stats-grid');
    const counters = document.querySelectorAll('.stat-number');
    
    if (!statsGrid || counters.length === 0) return;
    
    let animated = false;
    
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 1500; // Counter runtime duration in ms
                    const stepTime = Math.abs(Math.floor(duration / target));
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += Math.ceil(target / 50); // Increment size
                        if (current >= target) {
                            counter.textContent = target;
                            clearInterval(timer);
                        } else {
                            counter.textContent = current;
                        }
                    }, 30);
                });
                
                // Stop observing once counts run
                countObserver.unobserve(statsGrid);
            }
        });
    }, { threshold: 0.2 });
    
    countObserver.observe(statsGrid);
}

/* ==========================================================================
   11. CONTACT FORM HANDLER WITH FEEDBACKS
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('btn-submit-form');
    
    if (!form || !feedback) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Grab values
        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value.trim();
        const message = document.getElementById('form-message').value.trim();
        
        if (!name || !email || !subject || !message) {
            showFeedback('Please fill out all fields correctly.', 'error');
            return;
        }
        
        // Show submission in progress status
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Request...';
        }
        
        // Mock API submission simulation
        setTimeout(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            }
            
            showFeedback(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
            form.reset();
        }, 1500);
    });
    
    function showFeedback(text, type) {
        feedback.className = `form-feedback ${type}`;
        feedback.textContent = text;
        
        // Auto clear feedback after 6 seconds
        setTimeout(() => {
            feedback.style.opacity = '0';
            setTimeout(() => {
                feedback.textContent = '';
                feedback.className = 'form-feedback';
                feedback.style.opacity = '1';
            }, 300);
        }, 6000);
    }
}
