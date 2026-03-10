/* ============================================
   FARM SATHI — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Elements ----
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const demoForm = document.getElementById('demoForm');
    const sections = document.querySelectorAll('.section, .hero');

    // ---- Mobile Menu ----
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('open');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ---- Navbar scroll effect ----
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    }, { passive: true });

    // ---- Active nav link on scroll ----
    const observerNav = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-40% 0px -55% 0px'
    });

    sections.forEach(section => {
        if (section.id) observerNav.observe(section);
    });

    // ---- Scroll-triggered animations ----
    const animElements = document.querySelectorAll('.animate-on-scroll');
    const observerAnim = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger metric bar fills
                const bars = entry.target.querySelectorAll('.metric-bar-fill');
                bars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            bar.style.width = width;
                        });
                    });
                });

                // Trigger counter animations
                const counters = entry.target.querySelectorAll('[data-count]');
                counters.forEach(counter => animateCounter(counter));

                observerAnim.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animElements.forEach(el => observerAnim.observe(el));

    // ---- Hero stats counter animation ----
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const heroCounters = heroStats.querySelectorAll('[data-count]');
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    heroCounters.forEach(counter => animateCounter(counter));
                    heroObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        heroObserver.observe(heroStats);
    }

    // ---- Counter animation function ----
    function animateCounter(el) {
        if (el.dataset.animated) return;
        el.dataset.animated = 'true';
        const target = parseInt(el.dataset.count, 10);
        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            el.textContent = current;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }
        requestAnimationFrame(update);
    }

    // ---- Smooth scroll (fallback for older browsers) ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- Demo Form ----
    if (demoForm) {
        demoForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(demoForm);
            const name = formData.get('name');
            const phone = formData.get('phone');

            // Basic validation
            if (!name || !phone) {
                alert('Please fill in your name and phone number.');
                return;
            }

            // Replace form with success message
            const formWrap = demoForm.closest('.demo-form-wrap');
            formWrap.innerHTML = `
                <div class="form-success">
                    <div class="success-icon">✅</div>
                    <h3>Demo Request Received!</h3>
                    <p>Thank you, ${name}. Our team will contact you at ${phone} to arrange a field demonstration of the WeBot 6.0.</p>
                </div>
            `;
        });
    }

    // ---- Parallax subtle effect on hero ----
    const heroBg = document.querySelector('.hero-bg-img');
    if (heroBg && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight) {
                heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
            }
        }, { passive: true });
    }
});
