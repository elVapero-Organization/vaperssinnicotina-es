// ===== Mobile Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const warnDisplay = document.querySelector(".warn");

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    warnDisplay.classList.toggle('active');
});

// Close menu when clicking on a nav link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        warnDisplay.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        warnDisplay.classList.remove('active');
    }
});

// ===== Hero Slider Functionality =====
const sliderPrev = document.querySelector('.slider-prev');
const sliderNext = document.querySelector('.slider-next');
const dots = document.querySelectorAll('.dot');
const heroProductImage = document.getElementById('heroProductImage');
const heroBadge = document.getElementById('heroBadge');
const heroProductBtn = document.getElementById('heroProductBtn');
let currentSlide = 0;
const totalSlides = 3;

// Datos de productos para el slider (vapers desechables)
const products = [
    {
        title: 'Hayati Pro Ultra - 15000 caladas',
        description: 'Vaper desechable bestseller con muchas caladas y sabores vaper intensos.',
        image: 'images/Hayati-Pro-Ultra-15K-Espana-Vaper-Desechable-Apple-Mojito-0-Nicotina-15000-Caladas.png',
        alt: 'Cigarrillo electrónico desechable 15K caladas',
        puffs: '15K',
        puffsText: 'Caladas',
        url: 'https://elvapero.es/products/hayati-pro-ultra-0-15k-caladas-15000'
    },
    {
        title: 'Hayati Pro Max - 4000 caladas',
        description: 'Vaper desechable compacto con sabores vaper ricos.',
        image: 'images/Hayati-Pro-Max-4K-Espana-Vaper-Desechable-Atomic-Fireballs-4000-Caladas.png',
        alt: 'Cigarrillo electrónico desechable 4000 caladas',
        puffs: '4K',
        puffsText: 'Caladas',
        url: 'https://elvapero.es/products/hayati-pro-max-4k-caladas-4000'
    },

    {
        title: 'Maxi Puff Klip - 18000 caladas',
        description: 'Cigarrillo electrónico desechable con diseño innovador y puff muy largos.',
        image: 'images/Maxi-Puff-Klip-18K-Espana-Vaper-Desechable-Vanilla-Classic-18000-Caladas.png',
        alt: 'Cigarrillos electrónicos desechables 18K',
        puffs: '18K',
        puffsText: 'Caladas',
        url: 'https://elvapero.es/products/maxi-puff-klip-18k-caladas-18000'
    }
];

function updateSlider(index) {
    // Remove active class from all dots
    dots.forEach(dot => dot.classList.remove('active'));

    // Add active class to current dot
    if (dots[index]) {
        dots[index].classList.add('active');
    }

    currentSlide = index;

    // Get current product data
    const currentProduct = products[index];

    // Add slide animation effect
    const productImage = document.querySelector('.product-image');
    productImage.style.opacity = '0';
    productImage.style.transform = 'scale(0.95)';

    setTimeout(() => {
        // Update image
        if (heroProductImage && currentProduct) {
            heroProductImage.src = currentProduct.image;
            heroProductImage.alt = currentProduct.alt;
        }

        // Update badge
        if (heroBadge && currentProduct) {
            heroBadge.innerHTML = `
                <div class="badge-number">${currentProduct.puffs}</div>
                <div class="badge-text">${currentProduct.puffsText}</div>
            `;
        }

        // Update COMPRAR AHORA button link
        if (heroProductBtn && currentProduct) {
            heroProductBtn.href = currentProduct.url;
        }

        productImage.style.transition = 'all 0.5s ease';
        productImage.style.opacity = '1';
        productImage.style.transform = 'scale(1)';
    }, 100);
}

sliderNext.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider(currentSlide);
});

sliderPrev.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider(currentSlide);
});

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        updateSlider(index);
    });
});

// Auto-play slider (optional - can be removed)
let autoPlayInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider(currentSlide);
}, 5000);

// Pause auto-play on hover
const heroCenter = document.querySelector('.hero-center');
heroCenter.addEventListener('mouseenter', () => {
    clearInterval(autoPlayInterval);
});

heroCenter.addEventListener('mouseleave', () => {
    autoPlayInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider(currentSlide);
    }, 5000);
});

// ===== Hot Deals Navigation =====
const dealsNavLeft = document.querySelector('.deals-nav-left');
const dealsNavRight = document.querySelector('.deals-nav-right');
const dealCards = document.querySelectorAll('.deal-card');
let currentDeal = 1; // Start with middle card featured

function updateDeals(direction) {
    // Remove featured class from all cards
    dealCards.forEach(card => card.classList.remove('deal-card-featured'));

    // Update current deal
    if (direction === 'next') {
        currentDeal = (currentDeal + 1) % dealCards.length;
    } else {
        currentDeal = (currentDeal - 1 + dealCards.length) % dealCards.length;
    }

    // Add featured class to current card
    dealCards[currentDeal].classList.add('deal-card-featured');

    // Add animation
    dealCards[currentDeal].style.animation = 'none';
    setTimeout(() => {
        dealCards[currentDeal].style.animation = 'pulse 0.5s ease';
    }, 10);
}

if (dealsNavLeft) {
    dealsNavLeft.addEventListener('click', () => {
        updateDeals('prev');
    });
}

if (dealsNavRight) {
    dealsNavRight.addEventListener('click', () => {
        updateDeals('next');
    });
}

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1.1); }
        50% { transform: scale(1.15); }
        100% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

// ===== Smooth Scrolling for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Add scroll effect to header =====
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.98)';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
        header.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ===== Interactive Clock Animation =====
const clockHands = () => {
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // You can add actual clock hand rotation here if needed
    // This is a placeholder for future enhancement
};

setInterval(clockHands, 1000);

// ===== Add loading animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Show More Button Functionality =====
const showMoreBtn = document.getElementById('showMoreBtn');
const descriptionExpandable = document.getElementById('descriptionExpandable');

if (showMoreBtn && descriptionExpandable) {
    showMoreBtn.addEventListener('click', () => {
        const isExpanded = descriptionExpandable.classList.contains('expanded');

        if (isExpanded) {
            // Collapse
            descriptionExpandable.classList.remove('expanded');
            showMoreBtn.classList.remove('active');
            showMoreBtn.querySelector('.btn-text').textContent = 'Ver más';

            // Scroll to the section title smoothly
            setTimeout(() => {
                const descriptionSection = document.querySelector('.description-section');
                if (descriptionSection) {
                    descriptionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        } else {
            // Expand
            descriptionExpandable.classList.add('expanded');
            showMoreBtn.classList.add('active');
            showMoreBtn.querySelector('.btn-text').textContent = 'Ver menos';
        }
    });
}

// ===== Feature Cards Hover Effects =====
const featureCards = document.querySelectorAll('.feature-card');

featureCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});


// Age verification modal
const ageModal = document.getElementById("ageModal");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

window.addEventListener("load", () => {
    if (localStorage.getItem("ageConfirmed") != "true") {
        ageModal.style.display = "flex";
    } else {
        ageModal.style.display = "none";
    }
});

yesBtn.addEventListener("click", () => {
    localStorage.setItem("ageConfirmed", "true");
    ageModal.style.display = "none";
});

noBtn.addEventListener("click", () => {
    alert("Acceso denegado. Solo para mayores de 18 años.");
    window.close();
    window.location.href = "https://www.google.es";
});

// Hide the top warning when the page is scrolled
const warn = document.querySelector(".warn");
if (warn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 10) {
            warn.style.display = "none";
        } else {
            warn.style.display = "";
        }
    });
}


const city = document.getElementById("city");
const cont = document.querySelectorAll(".foot-cont-three a");
city.addEventListener("click", toggleCont);
function toggleCont() {
    city.classList.toggle("active");
    Array.from(cont).forEach((el) => {
        el.style.display = el.style.display === "block" ? "none" : "block";
    });
}

const yearSpan = document.querySelector('#year');
if (yearSpan) {
    yearSpan.innerText = new Date().getFullYear();
}
