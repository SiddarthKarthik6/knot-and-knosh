document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    const splashDuration = 2500;

    // 1. Splash Screen Transition
    setTimeout(() => {
        splashScreen.classList.add('fade-out');

        setTimeout(() => {
            mainContent.classList.remove('hidden');
            mainContent.classList.add('visible');

            // Trigger video play
            const video = document.getElementById('bg-video');
            if (video) video.play().catch(e => console.log("Autoplay prevented:", e));

            document.body.style.overflow = 'auto';
        }, 400);

    }, splashDuration);

    // 2. Interactive Invert Mode
    const toggleBtn = document.getElementById('toggle-btn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('inverted');
        });
    }

    // Navigation Overlay Logic
    const burgerMenu = document.getElementById('burger-menu');
    const navOverlay = document.getElementById('nav-overlay');
    const closeNav = document.getElementById('close-nav');
    const navLinks = document.querySelectorAll('.nav-links a');

    function toggleNav() {
        navOverlay.classList.toggle('active');
    }

    if (burgerMenu) burgerMenu.addEventListener('click', toggleNav);
    if (closeNav) closeNav.addEventListener('click', toggleNav);

    // Close nav when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', toggleNav);
    });
});

// --- Background Slideshow ---
document.addEventListener('DOMContentLoaded', () => {
    // Check if we should run the slideshow (don't run on index.html if it has the video mask active, 
    // but the user said "all images to the website". Let's apply it if the .menu-text-page or .contact-page exists)
    // Actually, simplest check: If there is no #bg-video, run slideshow.

    if (!document.getElementById('bg-video')) {
        const images = [
            'burger.webp',
            'pasta.webp',
            'macandcheese.webp',
            'pizza square.webp'
        ];

        // Create Container
        const bgContainer = document.createElement('div');
        bgContainer.id = 'bg-slideshow';
        document.body.prepend(bgContainer); // Prepend so it's behind everything

        // Create Overlay
        const overlay = document.createElement('div');
        overlay.id = 'bg-overlay';
        document.body.prepend(overlay);

        // Preload and Append Images
        images.forEach((src, index) => {
            const img = document.createElement('img');
            img.src = src;
            img.classList.add('slide-img');
            if (index === 0) img.classList.add('active'); // Show first one
            bgContainer.appendChild(img);
        });

        // Cycle Images
        let currentIndex = 0;
        const slideImages = document.querySelectorAll('.slide-img');

        setInterval(() => {
            slideImages[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % slideImages.length;
            slideImages[currentIndex].classList.add('active');
        }, 5000); // Change every 5 seconds
    }
});
