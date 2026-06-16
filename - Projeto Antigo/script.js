document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // --- CANVAS PARTICLES SYSTEM ---
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = 100;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.alpha = Math.random() * 0.5;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            draw() {
                ctx.fillStyle = `rgba(59, 130, 246, ${this.alpha})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) particles.push(new Particle());

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }
        animate();
    }

    // --- FLOATING NUMBERS (FINTECH STYLE) ---
    const floatingLayer = document.getElementById('floating-layer');
    const symbols = ['0', '1', '7+6=4', '12', 'λ', 'Σ', 'Φ', '01'];
    
    function createFloatings() {
        for (let i = 0; i < 20; i++) {
            const el = document.createElement('div');
            el.className = 'float-symbol';
            el.innerText = symbols[Math.floor(Math.random() * symbols.length)];
            el.style.left = Math.random() * 100 + '%';
            el.style.top = Math.random() * 100 + '%';
            el.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
            floatingLayer?.appendChild(el);
        }
    }
    createFloatings();

    // Reveal animation logic with Scale
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px) scale(0.95)';
    });
    
    const revealOnScroll = () => {
        revealElements.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                element.classList.add('active');
                element.style.opacity = '1';
                element.style.transform = 'translateY(0) scale(1)';
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // --- METHOD MODAL LOGIC ---
    const methodBubbles = document.querySelectorAll('.method-bubble');
    const modal = document.getElementById('method-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalText = document.getElementById('modal-text');
    const modalPillarNum = document.querySelector('.modal-bubble-num');
    const modalIconContainer = document.getElementById('modal-icon-container');
    const closeModal = document.querySelector('.close-modal');

    methodBubbles.forEach(bubble => {
        bubble.addEventListener('click', () => {
            const pillar = bubble.getAttribute('data-pillar');
            const title = bubble.getAttribute('data-title');
            const info = bubble.getAttribute('data-info');
            const iconName = bubble.getAttribute('data-icon');

            modalTitle.innerText = title;
            modalText.innerHTML = info;
            modalPillarNum.innerText = pillar;
            
            // Set Dynamic Icon
            modalIconContainer.innerHTML = `<i data-lucide="${iconName}" style="width: 50px; height: 50px;"></i>`;
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }

            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Stop scroll
        });
    });

    const hideModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scroll
    };

    closeModal?.addEventListener('click', hideModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) hideModal();
    });

    // Parallax Interaction
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) * 0.01;
        const y = (window.innerHeight / 2 - e.clientY) * 0.01;
        
        const hero = document.querySelector('.hero');
        if (hero) hero.style.transform = `translate(${x}px, ${y}px)`;
        
        const symbols = document.querySelectorAll('.float-symbol');
        symbols.forEach((s, i) => {
            const moveX = (window.innerWidth / 2 - e.clientX) * (0.02 + i * 0.001);
            const moveY = (window.innerHeight / 2 - e.clientY) * (0.02 + i * 0.001);
            s.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });

    // --- CAROUSEL LOGIC ---
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const nextBtn = document.querySelector('.carousel-next');
    const prevBtn = document.querySelector('.carousel-prev');
    let currentIndex = 0;

    if (track && slides.length > 0) {
        const updateCarousel = () => {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        };

        nextBtn?.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        });

        prevBtn?.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        });

        // Auto-play
        setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        }, 5000);
    }

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target?.scrollIntoView({});
        });
    });
});
