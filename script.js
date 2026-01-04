document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll за всички линкове
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    const nav = document.querySelector('.nav');
    if (nav) {
        const navOffset = nav.offsetTop;
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > navOffset) {
                nav.classList.add('sticky-nav');
            } else {
                nav.classList.remove('sticky-nav');
            }
        });
    }

    // Създаване на бутон за връщане нагоре
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-to-top';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollTopBtn);

    // Показване/скриване на бутона
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    // Scroll to top при клик
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const galleryImages = document.querySelectorAll('.gallery-img');
    if (galleryImages.length > 0) {
        // Създаване на modal за gallery
        const modal = document.createElement('div');
        modal.className = 'gallery-modal';
        modal.innerHTML = `
            <span class="close-modal">&times;</span>
            <img class="modal-content" alt="Gallery Image">
            <div class="modal-caption"></div>
        `;
        document.body.appendChild(modal);

        const modalImg = modal.querySelector('.modal-content');
        const modalCaption = modal.querySelector('.modal-caption');
        const closeBtn = modal.querySelector('.close-modal');

        // Отваряне на modal при клик на изображение
        galleryImages.forEach(img => {
            img.addEventListener('click', function() {
                modal.style.display = 'flex';
                modalImg.src = this.src;
                modalCaption.textContent = this.alt;
            });
        });

        // Затваряне на modal
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });

        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const nameInput = form.querySelector('input[type="text"]');
            const messageInput = form.querySelector('textarea');
            
            let isValid = true;
            
            // Валидация на email
            if (emailInput) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailInput.value)) {
                    alert('Моля, въведете валиден имейл адрес.');
                    isValid = false;
                }
            }
            
            // Валидация на име
            if (nameInput && nameInput.value.trim() === '') {
                alert('Моля, въведете вашето име.');
                isValid = false;
            }
            
            // Валидация на съобщение
            if (messageInput && messageInput.value.trim() === '') {
                alert('Моля, напишете съобщение.');
                isValid = false;
            }
            
            if (isValid) {
                // Показване на успешно съобщение
                showSuccessMessage(form);
                form.reset();
            }
        });
    });

    // ANIMATION ON SCROLL
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Добавяне на анимация за различни елементи
    const animatedElements = document.querySelectorAll('.service, .stat, .news-card, .team-card, .mentor-card, .activity-card');
    animatedElements.forEach(el => {
        el.classList.add('fade-in-element');
        observer.observe(el);
    });

    const counters = document.querySelectorAll('.stat h3');
    let hasAnimated = false;

    const animateCounters = () => {
        if (hasAnimated) return;
        
        counters.forEach(counter => {
            const target = parseInt(counter.textContent.replace(/\D/g, ''));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current) + '+';
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + '+';
                }
            };
            
            updateCounter();
        });
        
        hasAnimated = true;
    };

    // Стартиране на counter animation при скрол
    const statsSection = document.querySelector('.statistics');
    if (statsSection) {
        const statsObserver = new IntersectionObserver(function(entries) {
            if (entries[0].isIntersecting) {
                animateCounters();
            }
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    const createMobileMenu = () => {
        const nav = document.querySelector('.nav ul');
        if (!nav) return;

        const menuToggle = document.createElement('button');
        menuToggle.className = 'mobile-menu-toggle';
        menuToggle.innerHTML = '☰';
        menuToggle.setAttribute('aria-label', 'Toggle menu');
        
        const navContainer = document.querySelector('.nav > div:last-child');
        if (navContainer) {
            navContainer.insertBefore(menuToggle, nav);
            
            menuToggle.addEventListener('click', function() {
                nav.classList.toggle('show-mobile-menu');
                menuToggle.classList.toggle('active');
            });
        }
    };

    createMobileMenu();
});

function showSuccessMessage(form) {
    const successMsg = document.createElement('div');
    successMsg.className = 'success-message';
    successMsg.textContent = '✓ Вашето съобщение е изпратено успешно!';
    
    form.parentNode.insertBefore(successMsg, form.nextSibling);
    
    setTimeout(() => {
        successMsg.style.opacity = '0';
        setTimeout(() => successMsg.remove(), 300);
    }, 3000);
}

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
