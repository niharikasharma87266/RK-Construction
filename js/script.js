document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const mobileIcon = mobileBtn.querySelector('i');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            mobileIcon.classList.remove('ph-list');
            mobileIcon.classList.add('ph-x');
        } else {
            mobileIcon.classList.remove('ph-x');
            mobileIcon.classList.add('ph-list');
        }
    });

    // Close mobile menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileIcon.classList.remove('ph-x');
            mobileIcon.classList.add('ph-list');
        });
    });

    // Scroll Effects (Navbar shadow & Animations)
    const navbar = document.getElementById('navbar');

    // Intersection Observer for Scroll Animations
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    const faders = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });

    // Load WhatsApp Images dynamically
    loadProjects();

    // Prevent default form submit for smooth demo
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Sending... <i class="ph ph-spinner ph-spin"></i>';
        setTimeout(() => {
            btn.innerHTML = 'Message Sent! <i class="ph ph-check"></i>';
            btn.style.backgroundColor = '#10b981'; // Success green
            e.target.reset();
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
            }, 3000);
        }, 1500);
    });

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const captionText = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');

    // Close when clicking the X
    closeBtn.onclick = function () {
        lightbox.style.display = "none";
    }

    // Close when clicking outside the image
    lightbox.onclick = function (e) {
        if (e.target !== lightboxImg) {
            lightbox.style.display = "none";
        }
    }
});

async function loadProjects() {
    const gallery = document.getElementById('projects-gallery');
    if (!gallery) return;

    // Hardcode known paths based on standard structure for this task
    // We will render 6 boxes. Sometimes images may fail to load if not copied so we use placeholders or hide.

    try {
        const projectsList = [
            { file: "indian_house_classic.png", title: "Classic Indian Villa", type: "Exterior Design & Construction" },
            { file: "indian_house_modern.png", title: "Modern Premium Bungalow", type: "Turnkey Construction" },
            { file: "indian_house_interior.png", title: "Luxury Living Room", type: "Interior Finishing" },
            { file: "WhatsApp Image 2026-04-11 at 2.20.31 PM.jpeg", title: "Site Progress 1", type: "Residential Construction" },
            { file: "WhatsApp Image 2026-04-11 at 2.20.49 PM.jpeg", title: "Site Progress 2", type: "Residential Construction" },
            { file: "WhatsApp Image 2026-04-11 at 2.20.50 PM.jpeg", title: "Site Progress 3", type: "Residential Construction" },
            { file: "WhatsApp Image 2026-04-11 at 2.20.52 PM.jpeg", title: "Site Progress 4", type: "Residential Construction" },
            { file: "WhatsApp Image 2026-04-11 at 2.20.54 PM.jpeg", title: "Site Progress 5", type: "Residential Construction" },
            { file: "WhatsApp Image 2026-04-11 at 2.20.56 PM.jpeg", title: "Site Progress 6", type: "Residential Construction" },
            { file: "Gemini_Generated_Image_n9s92tn9s92tn9s9.png", title: "Site Progress 7", type: "Residential Construction" }
        ];

        projectsList.forEach((item, index) => {
            const delay = index % 3 === 0 ? '' : (index % 3 === 1 ? 'delay-1' : 'delay-2');
            const card = document.createElement('div');
            card.className = `project-card fade-in-up ${delay}`;

            // Wait for intersection observer to pick it up later if needed, but since we are injecting we can just initialize it
            card.innerHTML = `
                <img src="assets/images/projects/${item.file}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/600x450?text=Project+Ready';">
                <div class="project-overlay">
                    <h3>${item.title}</h3>
                    <span>${item.type}</span>
                </div>
            `;

            // Add click event for lightbox popup
            card.addEventListener('click', () => {
                const lightbox = document.getElementById('lightbox');
                const lightboxImg = document.getElementById('lightbox-img');
                const captionText = document.getElementById('lightbox-caption');

                lightbox.style.display = "block";
                const imgTag = card.querySelector('img');
                lightboxImg.src = imgTag.src;
                captionText.innerHTML = card.querySelector('h3').innerHTML;
            });

            gallery.appendChild(card);

            // Add slight appearance delay so they pop in nicely
            setTimeout(() => {
                card.classList.add('appear');
            }, 100 + (index * 100));
        });

    } catch (e) {
        console.error("Error loading projects", e);
    }
}
