document.addEventListener('DOMContentLoaded', () => {

    // --- Enhanced Entrance Animation ---
    anime.timeline({
        easing: 'easeOutExpo'
    })
        .add({
            targets: '#spider-logo-container',
            scale: [0, 1],
            rotate: [0, 360],
            opacity: [0, 1],
            duration: 1500,
            easing: 'easeOutElastic(1, .6)'
        })
        .add({
            targets: '#login-card',
            translateY: [100, 0],
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 1200,
            easing: 'spring(1, 80, 10, 0)'
        }, '-=1000')
        .add({
            targets: '.spider-web',
            scale: [0, 1],
            opacity: [0, 0.15],
            duration: 800,
            delay: anime.stagger(200),
            easing: 'easeOutElastic(1, .8)'
        }, '-=600');

    // --- 3D Parallax & Tilt ---
    const card = document.getElementById('login-card');
    const logoContainer = document.getElementById('spider-logo-container');
    const container = document.body;

    container.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 40;

        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;

        if (logoContainer) {
            logoContainer.style.transform = `translateX(${xAxis * -1.5}px) translateY(${yAxis * -1.5}px) rotateY(${xAxis * 0.5}deg)`;
        }
    });

    container.addEventListener('mouseleave', () => {
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
        if (logoContainer) {
            logoContainer.style.transform = `translateX(0) translateY(0)`;
        }
    });

    // --- Spider Password Logic ---
    const passwordInput = document.getElementById('password-input');
    const spiderOverlay = document.getElementById('spider-overlay');
    const toggleBtn = document.getElementById('toggle-password');
    let isPasswordVisible = false;

    const spiderSVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23151515'%3E%3Cpath d='M12 2C10.9 2 10 2.9 10 4V5H8C6.9 5 6 5.9 6 7V9H4V7C4 4.8 5.8 3 8 3H10V2H12M16 3C18.2 3 20 4.8 20 7V9H18V7C18 5.9 17.1 5 16 5H14V4C14 2.9 13.1 2 12 2V3H16M12 6C13.1 6 14 6.9 14 8V12H16V14H14V18C14 19.1 13.1 20 12 20C10.9 20 10 19.1 10 18V14H8V12H10V8C10 6.9 10.9 6 12 6M6 11V13H2V11H6M22 11V13H18V11H22M6 15V17H2V15H6M22 15V17H18V15H22Z'/%3E%3C/svg%3E";

    function createSpider() {
        const spider = document.createElement('div');
        spider.classList.add('spider');
        spider.style.backgroundImage = `url("${spiderSVG}")`;
        spider.style.width = '20px';
        spider.style.height = '20px';
        spider.style.position = 'absolute';
        spider.style.backgroundSize = 'contain';
        spider.style.backgroundRepeat = 'no-repeat';
        spider.style.top = '12px';
        return spider;
    }

    function updateSpiders() {
        const val = passwordInput.value;
        const currentSpiders = spiderOverlay.children.length;

        if (val.length > currentSpiders) {
            for (let i = currentSpiders; i < val.length; i++) {
                const spider = createSpider();
                spider.style.left = `${16 + (i * 18)}px`;
                spider.style.transform = 'translateY(-20px) scale(0)';
                spiderOverlay.appendChild(spider);

                anime({
                    targets: spider,
                    translateY: [
                        { value: -20, duration: 0 },
                        { value: 0, duration: 400, easing: 'easeOutBounce' }
                    ],
                    scale: [
                        { value: 0, duration: 0 },
                        { value: 1, duration: 400, easing: 'easeOutElastic(1, .8)' }
                    ]
                });
            }
        } else if (val.length < currentSpiders) {
            const diff = currentSpiders - val.length;
            for (let i = 0; i < diff; i++) {
                const spider = spiderOverlay.lastElementChild;
                if (spider) spider.remove();
            }
        }
    }

    passwordInput.addEventListener('input', updateSpiders);

    toggleBtn.addEventListener('click', () => {
        isPasswordVisible = !isPasswordVisible;

        if (isPasswordVisible) {
            passwordInput.type = 'text';
            passwordInput.classList.remove('text-transparent');
            passwordInput.classList.add('text-spiderDark');

            anime({
                targets: '.spider',
                translateX: () => anime.random(-300, 300),
                translateY: () => anime.random(-300, 300),
                rotate: () => anime.random(0, 360),
                scale: [1, 0],
                opacity: [1, 0],
                duration: 800,
                easing: 'easeOutExpo'
            });
        } else {
            passwordInput.type = 'password';
            passwordInput.classList.add('text-transparent');
            passwordInput.classList.remove('text-spiderDark');

            const spiders = document.querySelectorAll('.spider');
            spiders.forEach(s => {
                s.style.opacity = '1';
                s.style.transform = 'scale(1)';
            });

            anime({
                targets: '.spider',
                translateX: 0,
                translateY: 0,
                rotate: 0,
                scale: [0, 1],
                opacity: [0, 1],
                duration: 1000,
                easing: 'spring(1, 80, 10, 0)'
            });
        }
    });

    // --- Magnetic Button Effect ---
    const loginBtn = document.getElementById('login-btn');
    let btnBounds = loginBtn.getBoundingClientRect();

    // Update bounds on window resize
    window.addEventListener('resize', () => {
        btnBounds = loginBtn.getBoundingClientRect();
    });

    loginBtn.addEventListener('mousemove', (e) => {
        const btnCenterX = btnBounds.left + btnBounds.width / 2;
        const btnCenterY = btnBounds.top + btnBounds.height / 2;

        const deltaX = (e.clientX - btnCenterX) * 0.3;
        const deltaY = (e.clientY - btnCenterY) * 0.3;

        anime({
            targets: loginBtn,
            translateX: deltaX,
            translateY: deltaY,
            scale: 1.05,
            duration: 300,
            easing: 'easeOutCubic'
        });
    });

    loginBtn.addEventListener('mouseleave', () => {
        anime({
            targets: loginBtn,
            translateX: 0,
            translateY: 0,
            scale: 1,
            duration: 500,
            easing: 'easeOutElastic(1, .6)'
        });
    });

    // --- Epic Click Animation ---
    loginBtn.addEventListener('click', (e) => {
        // Prevent multiple clicks
        if (loginBtn.classList.contains('animating')) return;
        loginBtn.classList.add('animating');

        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.width = '10px';
        ripple.style.height = '10px';
        ripple.style.left = `${e.offsetX}px`;
        ripple.style.top = `${e.offsetY}px`;
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        loginBtn.appendChild(ripple);

        // Ripple animation
        anime({
            targets: ripple,
            width: '400px',
            height: '400px',
            opacity: [0.6, 0],
            duration: 800,
            easing: 'easeOutExpo',
            complete: () => ripple.remove()
        });

        // Button pulse animation
        anime.timeline({
            complete: () => loginBtn.classList.remove('animating')
        })
            .add({
                targets: loginBtn,
                scale: [1, 0.95],
                duration: 100,
                easing: 'easeInQuad'
            })
            .add({
                targets: loginBtn,
                scale: [0.95, 1.1],
                duration: 200,
                easing: 'easeOutQuad'
            })
            .add({
                targets: loginBtn,
                scale: [1.1, 1],
                duration: 300,
                easing: 'easeOutElastic(1, .5)'
            });

        // Particle burst effect
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.borderRadius = '50%';
            particle.style.background = '#E62429';
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.pointerEvents = 'none';
            loginBtn.appendChild(particle);

            const angle = (360 / 12) * i;
            const distance = 100;

            anime({
                targets: particle,
                translateX: Math.cos(angle * Math.PI / 180) * distance,
                translateY: Math.sin(angle * Math.PI / 180) * distance,
                scale: [1, 0],
                opacity: [1, 0],
                duration: 800,
                easing: 'easeOutExpo',
                complete: () => particle.remove()
            });
        }
    });
});
