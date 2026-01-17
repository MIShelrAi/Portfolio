document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const morphPath = document.getElementById('morphPath');
    const scrollProgress = document.querySelector('.scroll-progress');
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // --- 1. Morphogenesis (Background Blob) ---
    function generateMorphPath(progress) {
        const blend = Math.sin(progress * Math.PI * 2) * 0.5 + 0.5;
        const time = progress * 4 * Math.PI;

        const points = [];
        const segments = 120;
        
        for (let i = 0; i <= segments; i++) {
            const angle = (i / segments) * Math.PI * 2;
            const phase1 = Math.sin(progress * Math.PI) * 0.5 + 0.5;
            const phase2 = Math.sin((progress + 0.33) * Math.PI) * 0.5 + 0.5;
            
            const circleRadius = 120;
            const waveRadius = 100 + Math.sin(angle * 6 + time) * 40 * phase1;
            const flowerRadius = 100 + Math.sin(angle * 8) * 50 * phase2;
            
            const radius = circleRadius * (1 - phase1) + waveRadius * phase1 * (1 - phase2) + flowerRadius * phase2;
            const x = 200 + Math.cos(angle) * radius;
            const y = 200 + Math.sin(angle) * radius;
            
            points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
        }
        return points.join(' ') + ' Z';
    }

    // --- 2. Scroll Logic ---
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;

        // Animate Morph Path
        if (morphPath) morphPath.setAttribute('d', generateMorphPath(scrollPercent));

        // Rotate Morph Container
        const morphContainer = document.querySelector('.morph-container');
        if(morphContainer) {
            morphContainer.style.transform = `translate(-50%, -50%) rotate(${scrollTop * 0.05}deg)`;
        }

        // Progress Bar
        if (scrollProgress) scrollProgress.style.width = scrollPercent * 100 + '%';

        // Navbar Styles
        if (scrollTop > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');

        updateActiveLink();
    });

    // --- 3. Scroll Reveal Animation (Observer) ---
    const observerOptions = {
        threshold: 0.15, // Trigger when 15% of item is visible
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Add the reveal class to trigger CSS transition
                entry.target.classList.add('scroll-reveal');
                revealObserver.unobserve(entry.target); // Stop watching once revealed
            }
        });
    }, observerOptions);

    // Target elements: Skills and Project cards
    const animatedElements = document.querySelectorAll('.scroll-hidden');
    animatedElements.forEach((el, index) => {
        // Add staggering delay via inline style
        el.style.transitionDelay = `${index % 3 * 0.1}s`; 
        revealObserver.observe(el);
    });

    // --- 4. Navigation & Mobile Menu ---
    function updateActiveLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 150) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) link.classList.add('active');
        });
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- 5. Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});