/**
 * Personal Website - Main JavaScript
 * Mobile Navigation, Smooth Scroll, Form Handling
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
            const isExpanded = navLinks.classList.contains('active');
            menuBtn.setAttribute('aria-expanded', isExpanded);
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks && navLinks.classList.contains('active')) {
            if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        }
    });
    
    // Close mobile menu when clicking a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });
    
    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if href is just "#" or empty
            if (targetId === '#' || targetId === '') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // ACTIVE NAVIGATION ON SCROLL
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinksScroll = document.querySelectorAll('.nav-links a');
    
    function updateActiveNav() {
        let current = '';
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        
        navLinksScroll.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
    
    // ============================================
    // FORM HANDLING WITH VALIDATION
    // ============================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Get form fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const service = document.getElementById('service');
            const message = document.getElementById('message');
            const submitBtn = contactForm.querySelector('.btn-submit');
            
            // Reset previous errors
            const formGroups = contactForm.querySelectorAll('.form-group');
            formGroups.forEach(group => {
                const input = group.querySelector('input, select, textarea');
                if (input) {
                    input.style.borderColor = '';
                }
            });
            
            // Validation
            let isValid = true;
            let errorMessage = '';
            
            if (!name.value.trim()) {
                name.style.borderColor = '#ff4444';
                errorMessage = 'Mohon isi nama lengkap Anda.';
                isValid = false;
            } else if (name.value.trim().length < 2) {
                name.style.borderColor = '#ff4444';
                errorMessage = 'Nama terlalu pendek.';
                isValid = false;
            }
            
            if (!email.value.trim()) {
                email.style.borderColor = '#ff4444';
                errorMessage = 'Mohon isi alamat email.';
                isValid = false;
            } else if (!isValidEmail(email.value.trim())) {
                email.style.borderColor = '#ff4444';
                errorMessage = 'Format email tidak valid. Contoh: nama@domain.com';
                isValid = false;
            }
            
            if (!service.value || service.value === '') {
                service.style.borderColor = '#ff4444';
                errorMessage = 'Mohon pilih jenis layanan.';
                isValid = false;
            }
            
            if (!message.value.trim()) {
                message.style.borderColor = '#ff4444';
                errorMessage = 'Mohon isi pesan Anda.';
                isValid = false;
            } else if (message.value.trim().length < 10) {
                message.style.borderColor = '#ff4444';
                errorMessage = 'Pesan terlalu pendek. Minimal 10 karakter.';
                isValid = false;
            }
            
            if (!isValid) {
                showNotification(errorMessage || 'Mohon lengkapi semua field dengan benar.', 'error');
                return;
            }
            
            // Disable button during submission
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Mengirim...';
            submitBtn.disabled = true;
            
            // Prepare form data
            const formData = new FormData(contactForm);
            
            try {
                // Simulate API call (replace with actual endpoint)
                await simulateApiCall(formData);
                
                // Success
                showNotification('Pesan berhasil dikirim! Saya akan merespon dalam 1x24 jam.', 'success');
                contactForm.reset();
                
            } catch (error) {
                console.error('Form submission error:', error);
                showNotification('Maaf, terjadi kesalahan. Silakan coba lagi nanti.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
    
    // Helper: Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
        return emailRegex.test(email);
    }
    
    // Helper: Show notification
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotif = document.querySelector('.notification-toast');
        if (existingNotif) {
            existingNotif.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification-toast notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✓' : '⚠️'}</span>
                <span class="notification-message">${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // Style notification
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10B981' : '#EF4444'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 1rem;
            z-index: 9999;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
            animation: slideIn 0.3s ease;
            font-size: 0.875rem;
            max-width: 350px;
        `;
        
        const contentDiv = notification.querySelector('.notification-content');
        contentDiv.style.cssText = 'display: flex; align-items: center; gap: 0.75rem; flex: 1;';
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.25rem;
            cursor: pointer;
            padding: 0 0.25rem;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
        
        // Close button handler
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });
    }
    
    // Helper: Simulate API call (replace with actual fetch)
    function simulateApiCall(formData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Form data:', Object.fromEntries(formData));
                resolve();
            }, 1000);
        });
    }
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        .nav-links a.active {
            color: #3A9AFF;
        }
    `;
    document.head.appendChild(style);
    
    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
            navbar.style.background = 'rgba(255,255,255,0.98)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
            navbar.style.background = 'rgba(255,255,255,0.98)';
        }
        
        lastScroll = currentScroll;
    });
});

// ============================================
// LAZY LOADING IMAGES (Native + Fallback)
// ============================================
if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.setAttribute('loading', 'lazy');
    });
} else {
    // Fallback for older browsers
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}