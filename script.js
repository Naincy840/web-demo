document.addEventListener('DOMContentLoaded', () => {
    // Force play video
    const video = document.getElementById('hero-video');
    if (video) {
        video.play().catch(error => {
            console.log("Autoplay hindered. Waiting for user interaction or simplified logic.");
        });
    }

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navUl = document.getElementById('nav-ul');
    if (menuBtn && navUl) {
        menuBtn.addEventListener('click', () => {
            navUl.classList.toggle('active');
        });

        // Close menu on link click
        navUl.addEventListener('click', () => {
            navUl.classList.remove('active');
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Music Control Logic
    const musicBtn = document.getElementById('music-btn');
    const musicTrack = document.getElementById('bg-music');
    if (musicBtn && musicTrack) {
        musicTrack.volume = 0.1; // Ultra-soft subtle volume
        let isPlaying = false;

        musicBtn.addEventListener('click', () => {
            if (isPlaying) {
                musicTrack.pause();
                musicBtn.innerHTML = '<i data-lucide="volume-x"></i>';
            } else {
                musicTrack.play();
                musicBtn.innerHTML = '<i data-lucide="volume-2"></i>';
            }
            isPlaying = !isPlaying;
            lucide.createIcons();
        });
    }

    // Mock Data
    const destinations = [
        {
            name: "Cairo, Egypt",
            video: " https://www.pexels.com/download/video/31815449/",
            description: "Ancient pyramids and timeless history"
        },
        {
            name: "Santorini, Greece",
            video: "https://www.pexels.com/download/video/17407490/",
            description: "White buildings and blue domes"
        },
        {
            name: "Kyoto, Japan",
            video: "https://www.pexels.com/download/video/35559257/",
            description: "Ancient temples and cherry blossoms"
        },
        {
            name: "Bali, Indonesia",
            video:" https://www.pexels.com/download/video/18023477/",
            description: "Tropical paradise with lush green hills"
        },
        {
            name: "Swiss Alps",
            video: "https://www.pexels.com/download/video/11417061/",
            description: "Snowy peaks and crystal clear lakes"
        },
        {
            name: "Paris, France",
            video: "https://www.pexels.com/download/video/29249290/",
            description: "City of lights and romantic wonders"
        }
    ];

    const packages = [
        {
            title: "Aegean Dream",
            location: "Greece",
            price: "$1,299",
            duration: "7 Days",
            image: "https://img.freepik.com/free-photo/beautiful-girl-standing-boat-looking-mountains-ratchaprapha-dam-khao-sok-national-park-surat-thani-province-thailand_335224-849.jpg",
            rating: "4.9 (120 reviews)"
        },
        {
            title: "Zen Journey",
            location: "Japan",
            price: "$2,450",
            duration: "10 Days",
            image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kaWElMjB0b3VyaXNtfGVufDB8fDB8fHww",
            rating: "5.0 (85 reviews)"
        },
        {
            title: "Tropical Bliss",
            location: "Maldives",
            price: "$3,100",
            duration: "12 Days",
            image: "https://hblimg.mmtcdn.com/content/hubble/img/gwalior/mmt/destination/m_Destination_Gwalior_l_522_822.jpg",
            rating: "4.8 (210 reviews)"
        },
        {
            title: "Arctic Expedition",
            location: "Iceland",
            price: "$2,899",
            duration: "8 Days",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKNblmVj1TSERU3gEsYqZMPvqyQhP3pUKv0A&s",
            rating: "4.9 (95 reviews)"
        },
        {
            title: "Safari Adventure",
            location: "Kenya",
            price: "$3,500",
            duration: "14 Days",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-uNaM8L2F-WHzVbgL-vUwspe1NaUsHI_NAA&s",
            rating: "5.0 (140 reviews)"
        },
        {
            title: "Urban Explorer",
            location: "New York",
            price: "$1,850",
            duration: "6 Days",
            image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1000&auto=format&fit=crop",
            rating: "4.7 (310 reviews)"
        }
    ];

    // Inject Destinations
    const destinationsGrid = document.getElementById('destinations-grid');
    destinations.forEach(dest => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        
        let mediaHtml = '';
        if (dest.video) {
            mediaHtml = `<video autoplay muted loop playsinline class="card-video"><source src="${dest.video}" type="video/mp4"></video>`;
        } else {
            mediaHtml = `<img src="${dest.image}" alt="${dest.name}">`;
        }

        card.innerHTML = `
            ${mediaHtml}
            <div class="dest-info">
                <h3>${dest.name}</h3>
                <p>${dest.description}</p>
            </div>
        `;
        destinationsGrid.appendChild(card);
    });

    // Inject Packages
    const packagesGrid = document.getElementById('packages-grid');
    packages.forEach(pkg => {
        const card = document.createElement('div');
        card.className = 'package-card';
        
        let mediaHtml = '';
        if (pkg.video) {
            mediaHtml = `<video autoplay muted loop playsinline class="card-video"><source src="${pkg.video}" type="video/mp4"></video>`;
        } else {
            mediaHtml = `<img src="${pkg.image}" alt="${pkg.title}">`;
        }

        card.innerHTML = `
            <div class="package-img">
                ${mediaHtml}
                <div class="package-price">${pkg.price}</div>
            </div>
            <div class="package-content">
                <h3>${pkg.title}</h3>
                <div class="package-meta">
                    <span><i data-lucide="map-pin"></i> ${pkg.location}</span>
                    <span><i data-lucide="clock"></i> ${pkg.duration}</span>
                </div>
                <div class="package-footer">
                    <div class="rating">
                        <i data-lucide="star"></i> ${pkg.rating}
                    </div>
                    <button class="btn-primary">View Deal</button>
                </div>
            </div>
        `;
        packagesGrid.appendChild(card);
    });

    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Adventure Enthusiast",
            text: "Santorini was magical. Every detail was perfect!",
            avatar: "https://i.pravatar.cc/100?u=sarah"
        },
        {
            name: "Mark Tuan",
            role: "Solo Traveler",
            text: "Kyoto was incredibly insightful. Expert guides!",
            avatar: "https://i.pravatar.cc/100?u=mark"
        },
        {
            name: "Elena Rodriguez",
            role: "Family Traveler",
            text: "Swiss Alps trip was the highlight of our year.",
            avatar: "https://i.pravatar.cc/100?u=elena"
        },
        {
            name: "Kenji Sato",
            role: "Nature Lover",
            text: "Bali's sunrise was pure bliss. Highly recommend!",
            avatar: "https://i.pravatar.cc/100?u=kenji"
        }
    ];

    // Inject Testimonials
    const testimonialsSlider = document.querySelector('.testimonials-slider');
    testimonialsSlider.style.display = 'grid';
    testimonialsSlider.style.gridTemplateColumns = 'repeat(2, 1fr)';
    testimonialsSlider.style.gridTemplateRows = 'repeat(2, auto)';
    testimonialsSlider.style.gridAutoFlow = 'column'; // Forces 2 in first col, 2 in second col
    testimonialsSlider.style.gap = '2rem';
    
    testimonials.forEach(t => {
        const card = document.createElement('div');
        card.className = 'testimonial-card glass';
        card.style.padding = '1.5rem';
        card.style.borderRadius = '24px';
        card.style.position = 'relative';
        card.style.textAlign = 'left';
        card.style.background = 'rgba(255, 255, 255, 0.05)'; // Very low opacity for background visibility
        card.style.backdropFilter = 'blur(10px)';
        card.style.border = '1px solid rgba(255, 255, 255, 0.1)';
        card.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.cursor = 'pointer';

        card.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1rem;">
                <img src="${t.avatar}" alt="${t.name}" style="width: 45px; height: 45px; border-radius: 50%; border: 2px solid var(--primary);">
                <div>
                    <h4 style="font-weight: 800; color: var(--white); font-size: 0.9rem; margin-bottom: 0;">${t.name}</h4>
                    <span style="font-size: 0.7rem; color: rgba(255, 255, 255, 0.6);">${t.role}</span>
                </div>
            </div>
            <div style="color: var(--accent); margin-bottom: 0.8rem; display: flex; gap: 2px;">
                <i data-lucide="star" style="width: 12px; height: 12px; fill: var(--accent);"></i>
                <i data-lucide="star" style="width: 12px; height: 12px; fill: var(--accent);"></i>
                <i data-lucide="star" style="width: 12px; height: 12px; fill: var(--accent);"></i>
                <i data-lucide="star" style="width: 12px; height: 12px; fill: var(--accent);"></i>
                <i data-lucide="star" style="width: 12px; height: 12px; fill: var(--accent);"></i>
            </div>
            <p style="font-style: italic; color: var(--white); font-size: 0.9rem; line-height: 1.4;">"${t.text}"</p>
        `;

        // Hover Effect
        card.onmouseover = () => {
            card.style.transform = 'scale(1.05) translateY(-5px)';
            card.style.background = 'rgba(255, 255, 255, 0.15)';
            card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        };
        card.onmouseout = () => {
            card.style.transform = 'scale(1) translateY(0)';
            card.style.background = 'rgba(255, 255, 255, 0.05)';
            card.style.boxShadow = 'none';
        };

        testimonialsSlider.appendChild(card);
    });

    // Booking Form Submission
    const bookingForm = document.querySelector('.booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = bookingForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending Request...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Your travel request has been sent! Our expert will contact you soon.');
            btn.innerText = originalText;
            btn.disabled = false;
            bookingForm.reset();
        }, 1500);
    });

    // Scroll Reveal Animation Integration
    const revealSections = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealSections.forEach(section => {
        revealObserver.observe(section);
    });

    // Re-initialize icons for dynamic content
    lucide.createIcons();
});
