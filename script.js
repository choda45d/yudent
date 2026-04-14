// === PAGE TRANSITION ===
document.addEventListener('DOMContentLoaded', () => {
    // On page load - animate panels out (reveal page)
    document.body.classList.add('transition-leave');
    setTimeout(() => {
        document.body.classList.remove('transition-leave');
    }, 700);

    // Intercept navigation links with data-page attribute
    document.querySelectorAll('a[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#' || href.startsWith('#')) return;

            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            if (href === currentPage) return;

            e.preventDefault();
            document.body.classList.add('transition-enter');
            const overlay = document.querySelector('.page-transition');
            if (overlay) overlay.style.pointerEvents = 'all';

            setTimeout(() => {
                window.location.href = href;
            }, 650);
        });
    });
});

// === PRELOADER ===
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const loaderBar = document.getElementById('loader-bar');

    if (preloader && loaderBar) {
        let width = 0;
        const interval = setInterval(() => {
            width += Math.random() * 30;
            if (width >= 100) {
                width = 100;
                clearInterval(interval);
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                    }, 500);
                }, 300);
            }
            loaderBar.style.width = width + '%';
        }, 100);
    }
});

// === NAVIGATION ===
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (navbar) {
        navbar.classList.toggle('scrolled', currentScroll > 50);
    }
    lastScroll = currentScroll;
}, { passive: true });

// Trigger scroll on load to set initial state
window.dispatchEvent(new Event('scroll'));

// === MOBILE MENU ===
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// === SCROLL REVEAL ===
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('active');
            }, index * 100);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
});

// === COUNTER ANIMATION ===
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + (target === 100 ? '%' : '+');
                    }
                };
                updateCounter();
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.getElementById('stats');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// === PARALLAX ===
let ticking = false;
const hero = document.getElementById('hero');

if (hero) {
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                if (window.scrollY < window.innerHeight) {
                    hero.style.backgroundPositionY = window.scrollY * 0.4 + 'px';
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// === CONTACT FORM ===
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = e.target.querySelector('.form-submit');
        if (!btn) return;
        const originalText = btn.textContent;
        const _flang = localStorage.getItem('yudent-lang') || 'sr';
        const _ft = (typeof translations !== 'undefined' && translations[_flang]) ? translations[_flang] : {};
        btn.textContent = _ft['form-sending'] || 'Slanje...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = _ft['form-sent'] || 'Poruka Poslata! ✓';
            btn.style.background = '#22c55e';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
                e.target.reset();
            }, 3000);
        }, 1500);
    });
}

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// === GALLERY SYSTEM ===
const galleryData = {
    audi: {
        name: 'Audi',
        images: [
            { src: 'slike/audipre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/audipre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/audiposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/audiposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    dacia: {
        name: 'Dacia',
        images: [
            { src: 'slike/daciapre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/daciaposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    fiat: {
        name: 'Fiat',
        images: [
            { src: 'slike/fiatpre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/fiatpre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/fiatpre-3.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/fiatposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/fiatposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/fiatposle-3.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    ford: {
        name: 'Ford',
        images: [
            { src: 'slike/fordpre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/fordpre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/fordposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/fordposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    honda: {
        name: 'Honda',
        images: [
            { src: 'slike/hondapre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/hondapre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/hondaposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/hondaposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    hyundai: {
        name: 'Hyundai',
        images: [
            { src: 'slike/hyundaipre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/hyundaiposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/hyundaiposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    kia: {
        name: 'Kia',
        images: [
            { src: 'slike/kiapre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/kiapre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/kiaposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/kiaposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    mazda: {
        name: 'Mazda',
        images: [
            { src: 'slike/mazdapre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/mazdapre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' }
        ]
    },
    mercedes: {
        name: 'Mercedes-Benz',
        images: [
            { src: 'slike/mercedespre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/mercedespre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/mercedesposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/mercedesposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    mitsubishi: {
        name: 'Mitsubishi',
        images: [
            { src: 'slike/mitshubishipre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/mitshubishipre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/mitshubishiposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/mitshubishiposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    nissan: {
        name: 'Nissan',
        images: [
            { src: 'slike/nissanpre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/nissanpre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/nissanposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/nissanposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    opel: {
        name: 'Opel',
        images: [
            { src: 'slike/opelpre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/opelpre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/opelposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/opelposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    peugeot: {
        name: 'Peugeot',
        images: [
            { src: 'slike/peugeotpre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/peugeotpre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/peugeotposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    renault: {
        name: 'Renault',
        images: [
            { src: 'slike/renopre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/renopre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/renoposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/renoposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    suzuki: {
        name: 'Suzuki',
        images: [
            { src: 'slike/suzukipre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/suzukipre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/suzukiposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' },
            { src: 'slike/suzukiposle-2.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    },
    volkswagen: {
        name: 'Volkswagen',
        images: [
            { src: 'slike/volkswagenpre-1.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/volkswagenpre-2.jpg', title: 'Pre Popravke', desc: 'Stanje vozila pre PDR tretmana' },
            { src: 'slike/volkswagenposle-1.jpg', title: 'Posle Popravke', desc: 'Rezultat nakon PDR tretmana' }
        ]
    }
};

// Gallery modal elements
const galleryModal = document.getElementById('galleryModal');
const modalBrandName = document.getElementById('modalBrandName');
const modalGallery = document.getElementById('modalGallery');
const modalClose = document.getElementById('modalClose');

// Lightbox elements
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentImages = [];
let currentImageIndex = 0;

// Open gallery modal when brand card is clicked
if (galleryModal) {
    document.querySelectorAll('.brand-card').forEach(card => {
        card.addEventListener('click', () => {
            const brand = card.getAttribute('data-brand');
            const brandData = galleryData[brand];

            if (brandData) {
                modalBrandName.textContent = brandData.name;
                currentImages = brandData.images;

                const _glang = localStorage.getItem('yudent-lang') || 'sr';
                const _gt = (typeof translations !== 'undefined' && translations[_glang]) ? translations[_glang] : {};

                if (brandData.images.length > 0) {
                    modalGallery.innerHTML = brandData.images.map((img, index) => {
                        let captionTitle = img.title;
                        let captionDesc = img.desc;
                        if (img.title === 'Pre Popravke') {
                            captionTitle = _gt['gallery-before'] || img.title;
                            captionDesc = _gt['gallery-before-desc'] || img.desc;
                        } else if (img.title === 'Posle Popravke') {
                            captionTitle = _gt['gallery-after'] || img.title;
                            captionDesc = _gt['gallery-after-desc'] || img.desc;
                        }
                        return `
                        <div class="modal-image" data-index="${index}">
                            <img src="${img.src}" alt="${captionTitle}" loading="lazy">
                            <div class="modal-image-overlay">
                                <div class="modal-image-caption">
                                    <strong>${captionTitle}</strong>
                                    ${captionDesc}
                                </div>
                            </div>
                        </div>
                    `;
                    }).join('');

                    modalGallery.querySelectorAll('.modal-image').forEach(img => {
                        img.addEventListener('click', () => {
                            currentImageIndex = parseInt(img.getAttribute('data-index'));
                            openLightbox();
                        });
                    });
                } else {
                    modalGallery.innerHTML = `
                        <div class="no-images">
                            <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                                <circle cx="8.5" cy="8.5" r="1.5"/>
                                <polyline points="21 15 16 10 5 21"/>
                            </svg>
                            <h4>${_gt['gallery-no-images-title'] || 'Uskoro dolaze slike'}</h4>
                            <p>${_gt['gallery-no-images-desc'] || 'Trenutno nemamo fotografije za ovaj brend. Kontaktirajte nas za više informacija.'}</p>
                        </div>
                    `;
                }

                galleryModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    modalClose.addEventListener('click', () => {
        galleryModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    galleryModal.addEventListener('click', (e) => {
        if (e.target === galleryModal) {
            galleryModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Lightbox functions
function openLightbox() {
    if (!lightbox) return;
    lightboxImage.src = currentImages[currentImageIndex].src;
    lightbox.classList.add('active');
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % currentImages.length;
    lightboxImage.src = currentImages[currentImageIndex].src;
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
    lightboxImage.src = currentImages[currentImageIndex].src;
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    }
    if (galleryModal && galleryModal.classList.contains('active') && e.key === 'Escape') {
        galleryModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});