document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = {
                name: contactForm.querySelector('input[type="text"]').value,
                email: contactForm.querySelector('input[type="email"]').value,
                phone: contactForm.querySelector('input[type="tel"]').value,
                interest: contactForm.querySelector('select').value,
                message: contactForm.querySelector('textarea').value
            };

            try {
                // Call real backend (Vercel serverless API)
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (result.success) {
                    // Show success feedback
                    const btn = contactForm.querySelector('button');
                    const originalText = btn.innerText;
                    btn.innerText = 'Sent Successfully!';
                    btn.style.backgroundColor = '#28a745';

                    contactForm.reset();

                    setTimeout(() => {
                        btn.innerText = originalText;
                        btn.style.backgroundColor = '';
                    }, 3000);
                }

            } catch (error) {
                console.error('Submission error:', error);
                alert('Something went wrong. Please try again later.');
            }
        });
    }

    // Scroll Reveal Animation (Simple)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.price-card, .amenity-item, .section-padding h2').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Floor Plan Switcher
    const floorBtns = document.querySelectorAll('.floor-btn');
    const floorContent = document.getElementById('floorPlanContent');
    const floorPlans = {
        '1bhk': { img: 'https://via.placeholder.com/800x400?text=1+BHK+Floor+Plan', text: 'Spacious 1 BHK Layout (705 sq.ft.)' },
        '2bhk': { img: 'https://via.placeholder.com/800x500?text=2+BHK+Floor+Plan', text: 'Elegant 2 BHK Layout (1101 sq.ft.)' },
        '3bhk': { img: 'https://via.placeholder.com/800x600?text=3+BHK+Floor+Plan', text: 'Luxurious 3 BHK Layout (1380 sq.ft.)' }
    };

    floorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');

            // Update buttons
            floorBtns.forEach(b => b.style.background = '#eee');
            btn.style.background = 'var(--primary)';
            btn.style.color = 'var(--white)';

            // Update content
            floorContent.innerHTML = `
                <img src="${floorPlans[type].img}" alt="Floor Plan" style="max-width: 100%; border-radius: 4px; animation: fadeIn 0.5s ease;">
                <p style="margin-top: 1rem; font-weight: 500;">${floorPlans[type].text}</p>
            `;
        });
    });
});
