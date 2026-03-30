/**
 * OBSERVATA - JavaScript
 * Enterprise Homepage Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMobileNav();
    initScrollAnimations();
    initConnectionCanvas();
    initParallax();
    initSmoothScroll();
});

/**
 * Navigation scroll effect
 */
function initNavigation() {
    const header = document.querySelector('.header');
    
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }, { passive: true });
}

/**
 * Mobile navigation toggle
 */
function initMobileNav() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
    
    if (!mobileMenuBtn || !mobileNav) return;
    
    function openMobileNav() {
        mobileNav.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeMobileNav() {
        mobileNav.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    mobileMenuBtn.addEventListener('click', openMobileNav);
    
    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', closeMobileNav);
    }
    
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileNav);
    }
    
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            closeMobileNav();
        }
    });
}

/**
 * Scroll-triggered animations
 */
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    if (!animateElements.length) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animateElements.forEach(el => observer.observe(el));
}

/**
 * Canvas-based connection visualization
 * "Dots. Connected." concept
 */
function initConnectionCanvas() {
    const canvas = document.getElementById('connectionCanvas');
    
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationFrame;
    let time = 0;
    
    const nodes = [
        { x: 0.3, y: 0.15 },
        { x: 0.7, y: 0.2 },
        { x: 0.2, y: 0.45 },
        { x: 0.5, y: 0.5 },
        { x: 0.8, y: 0.55 },
        { x: 0.35, y: 0.75 },
        { x: 0.65, y: 0.85 },
        { x: 0.45, y: 0.3 }
    ];
    
    const connections = [
        [0, 3], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [7, 3]
    ];
    
    function resizeCanvas() {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width * 2;
        canvas.height = rect.height * 2;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        ctx.scale(2, 2);
    }
    
    function draw() {
        const width = canvas.width / 2;
        const height = canvas.height / 2;
        
        ctx.clearRect(0, 0, width, height);
        
        const nodePositions = nodes.map(node => ({
            x: node.x * width,
            y: node.y * height + Math.sin(time * 0.02 + node.x * 5) * 5
        }));
        
        connections.forEach(([from, to]) => {
            const start = nodePositions[from];
            const end = nodePositions[to];
            
            const gradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
            gradient.addColorStop(0, 'rgba(5, 152, 206, 0.3)');
            gradient.addColorStop(1, 'rgba(10, 212, 184, 0.3)');
            
            ctx.beginPath();
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(end.x, end.y);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 2;
            ctx.stroke();
        });
        
        nodePositions.forEach((pos, i) => {
            const pulse = Math.sin(time * 0.05 + i) * 0.3 + 0.7;
            const radius = 6 * pulse;
            
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
            ctx.fillStyle = '#0598ce';
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, radius + 8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(5, 152, 206, 0.2)';
            ctx.fill();
        });
        
        time++;
        animationFrame = requestAnimationFrame(draw);
    }
    
    resizeCanvas();
    draw();
    
    window.addEventListener('resize', () => {
        cancelAnimationFrame(animationFrame);
        resizeCanvas();
        draw();
    });
}

/**
 * Parallax effect for hero layers
 */
function initParallax() {
    const layers = document.querySelectorAll('.hero-layer');
    
    if (!layers.length) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                
                layers.forEach((layer, index) => {
                    const speed = 0.1 + (index * 0.03);
                    layer.style.transform = `translateY(${scrolled * speed}px)`;
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    }, { passive: true });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Optional: Stagger animation for grid items
 */
function staggerAnimation() {
    const grids = document.querySelectorAll('.outcomes-grid, .services-grid');
    
    grids.forEach(grid => {
        const cards = grid.querySelectorAll('.outcome-card, .service-card');
        
        cards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.1}s`;
        });
    });
}

staggerAnimation();
