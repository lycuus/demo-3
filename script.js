document.addEventListener('DOMContentLoaded', function() {
    // ========== DOM Elements ==========
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const sliderContainer = document.getElementById('sliderContainer');
    const sliderWrapper = document.getElementById('sliderWrapper');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoPlayInterval;
    let isTransitioning = false;
    
    // ========== Navbar Scroll Effect ==========
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    
    // ========== Mobile Menu Toggle ==========
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            const lines = this.querySelectorAll('.hamburger-line');
            if (navMenu.classList.contains('active')) {
                lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                lines[1].style.opacity = '0';
                lines[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            }
        });
        
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const lines = hamburger.querySelectorAll('.hamburger-line');
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            }
        });
    }
    
    // ========== Slider Functions ==========
    function updateSlider(index, withTransition = true) {
        if (isTransitioning) return;
        isTransitioning = true;
        
        // Update class active pada slide dan dot
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        // Geser container
        const offset = -index * 100;
        if (withTransition) {
            sliderContainer.style.transition = 'transform 0.5s ease';
        } else {
            sliderContainer.style.transition = 'none';
        }
        sliderContainer.style.transform = `translateX(${offset}%)`;
        
        currentIndex = index;
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    }
    
    function nextSlide() {
        if (!isTransitioning) {
            const next = (currentIndex + 1) % totalSlides;
            updateSlider(next, true);
            resetAutoPlay();
        }
    }
    
    function prevSlide() {
        if (!isTransitioning) {
            const prev = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider(prev, true);
            resetAutoPlay();
        }
    }
    
    // ========== Dot Click Handler ==========
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            if (index !== currentIndex && !isTransitioning) {
                updateSlider(index, true);
                resetAutoPlay();
            }
        });
    });
    
    // ========== Auto Play setiap 5 detik ==========
    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(() => {
            if (!isTransitioning) {
                nextSlide();
            }
        }, 5000);
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }
    
    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }
    
    // Hover/Touch pause auto play
    if (sliderWrapper) {
        sliderWrapper.addEventListener('mouseenter', stopAutoPlay);
        sliderWrapper.addEventListener('mouseleave', startAutoPlay);
    }
    
    // ========== Touch Swipe Support ==========
    let touchStartX = 0;
    
    sliderContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
    }, { passive: true });
    
    sliderContainer.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diffX = touchStartX - touchEndX;
        const threshold = 50;
        
        if (Math.abs(diffX) > threshold && !isTransitioning) {
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            resetAutoPlay();
        } else {
            startAutoPlay();
        }
    }, { passive: true });
    
    // ========== Mouse Drag Support (Desktop) ==========
    let mouseStartX = 0;
    let isMouseDown = false;
    
    sliderContainer.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isMouseDown = true;
        mouseStartX = e.clientX;
        stopAutoPlay();
        sliderContainer.style.cursor = 'grabbing';
    });
    
    window.addEventListener('mouseup', (e) => {
        if (!isMouseDown) return;
        isMouseDown = false;
        const mouseEndX = e.clientX;
        const diffX = mouseStartX - mouseEndX;
        const threshold = 50;
        
        if (Math.abs(diffX) > threshold && !isTransitioning) {
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            resetAutoPlay();
        } else {
            startAutoPlay();
        }
        sliderContainer.style.cursor = 'grab';
    });
    
    // ========== Keyboard Navigation ==========
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && !isTransitioning) {
            e.preventDefault();
            prevSlide();
            resetAutoPlay();
        } else if (e.key === 'ArrowRight' && !isTransitioning) {
            e.preventDefault();
            nextSlide();
            resetAutoPlay();
        }
    });
    
    // ========== Window Resize Handler ==========
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (!isTransitioning) {
                updateSlider(currentIndex, false);
            }
        }, 150);
    });
    
    // ========== Initialize ==========
    function init() {
        // Set active pertama
        slides[0].classList.add('active');
        dots[0].classList.add('active');
        currentIndex = 0;
        sliderContainer.style.transform = 'translateX(0%)';
        startAutoPlay();
        handleNavbarScroll();
        
        // Set cursor style
        sliderContainer.style.cursor = 'grab';
    }
    
    init();
});

// ========== Top Up Form Functionality ==========
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements for Top Up
    const userIdInput = document.getElementById('userId');
    const serverIdInput = document.getElementById('serverId');
    const checkAccountBtn = document.getElementById('checkAccountBtn');
    const accountResult = document.getElementById('accountResult');
    const accountNameSpan = document.getElementById('accountName');
    const nominalCards = document.querySelectorAll('.nominal-card');
    const paymentCards = document.querySelectorAll('.payment-card');
    const summaryDiamonds = document.getElementById('summaryDiamonds');
    const totalPriceSpan = document.getElementById('totalPrice');
    const payBtn = document.getElementById('payBtn');
    
    let selectedDiamonds = 172;
    let selectedPrice = 22000;
    let selectedPayment = 'QRIS';
    
    // Cek Akun Function
    if (checkAccountBtn) {
        checkAccountBtn.addEventListener('click', function() {
            const userId = userIdInput?.value.trim();
            const serverId = serverIdInput?.value.trim();
            
            if (!userId || !serverId) {
                alert('Mohon isi User ID dan Server ID terlebih dahulu');
                return;
            }
            
            // Simulasi pengecekan akun
            accountResult.style.display = 'flex';
            accountNameSpan.textContent = `RRQ • Kairi (ID: ${userId} | Server: ${serverId})`;
        });
    }
    
    // Nominal Selection
    nominalCards.forEach(card => {
        card.addEventListener('click', function() {
            nominalCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            selectedDiamonds = parseInt(this.dataset.diamonds);
            selectedPrice = parseInt(this.dataset.price);
            
            if (summaryDiamonds) summaryDiamonds.textContent = selectedDiamonds.toLocaleString();
            if (totalPriceSpan) totalPriceSpan.textContent = `Rp ${selectedPrice.toLocaleString()}`;
        });
    });
    
    // Payment Selection
    paymentCards.forEach(card => {
        card.addEventListener('click', function() {
            paymentCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            selectedPayment = this.querySelector('span')?.textContent || 'QRIS';
        });
    });
    
    // Pay Button
    if (payBtn) {
        payBtn.addEventListener('click', function() {
            const userId = userIdInput?.value.trim();
            const serverId = serverIdInput?.value.trim();
            
            if (!userId || !serverId) {
                alert('Mohon isi User ID dan Server ID terlebih dahulu');
                return;
            }
            
            alert(`✓ Pesanan Anda:\nGame: Mobile Legends\nUser ID: ${userId}\nServer ID: ${serverId}\nDiamonds: ${selectedDiamonds}\nTotal: Rp ${selectedPrice.toLocaleString()}\nMetode: ${selectedPayment}\n\nTerima kasih! Silakan lanjutkan pembayaran.`);
        });
    }
});


// ========== POPUP BANNER ==========
document.addEventListener('DOMContentLoaded', function() {
    const popupBanner = document.getElementById('popupBanner');
    const closeDesktop = document.getElementById('closeDesktop');
    const closeMobile = document.getElementById('closeMobile');
    const popupOverlay = document.querySelector('.popup-overlay');
    
    // Cek apakah popup sudah ditampilkan di session ini
    const hasShownPopup = sessionStorage.getItem('popupShown');
    
    // Tampilkan popup saat halaman dimuat (jika belum ditampilkan)
    if (!hasShownPopup) {
        setTimeout(() => {
            popupBanner.classList.add('active');
            sessionStorage.setItem('popupShown', 'true');
        }, 500); // Muncul setelah 0.5 detik
    }
    
    // Function to close popup
    function closePopup() {
        popupBanner.classList.remove('active');
    }
    
    // Close dengan tombol silang (Desktop)
    if (closeDesktop) {
        closeDesktop.addEventListener('click', closePopup);
    }
    
    // Close dengan tombol silang (Mobile)
    if (closeMobile) {
        closeMobile.addEventListener('click', closePopup);
    }
    
    // Close dengan klik overlay (background gelap)
    if (popupOverlay) {
        popupOverlay.addEventListener('click', closePopup);
    }
    
    // Close dengan tombol ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && popupBanner.classList.contains('active')) {
            closePopup();
        }
    });
    
    // Optional: Klik pada gambar juga bisa close (jika diinginkan)
    const popupImages = document.querySelectorAll('.popup-image');
    popupImages.forEach(img => {
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            // Hapus comment di bawah jika ingin klik gambar langsung close
            // closePopup();
        });
    });
});