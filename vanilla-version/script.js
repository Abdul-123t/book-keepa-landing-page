document.addEventListener('DOMContentLoaded', () => {
    // --- Sticky Navbar & Scroll Progress ---
    const navbar = document.getElementById('navbar');
    const stickyWhatsapp = document.getElementById('sticky-whatsapp');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            stickyWhatsapp.classList.add('show');
        } else {
            navbar.classList.remove('scrolled');
            stickyWhatsapp.classList.remove('show');
        }

        // Active Link Highlighting
        let current = '';
        const sections = document.querySelectorAll('section, header');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinksContainer = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinksContainer.style.display = navLinksContainer.style.display === 'flex' ? 'none' : 'flex';
        mobileMenu.classList.toggle('active');
    });

    // --- Reveal Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-fade');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            
            // Close all others
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // --- Interactive Chat Demo ---
    const chatBox = document.getElementById('chat-box');
    const typingIndicator = document.getElementById('typing-indicator');
    const showDemoBtn = document.getElementById('show-demo-btn');

    const demoMessages = [
        { type: 'user', text: 'sold 2 bags of rice' },
        { type: 'bot', text: 'Got it! Recorded 2 bags of rice sale. Your total sales for today: ₦45,000. Well done! 🚀' },
        { type: 'user', text: 'remind me to pay rent tomorrow' },
        { type: 'bot', text: 'No problem! I will remind you to pay your rent tomorrow at 9 AM. 📅' },
        { type: 'user', text: 'how much did I spend this week?' },
        { type: 'bot', text: 'This week, you spent ₦12,500 on supplies and ₦5,000 on utilities. Total: ₦17,500.' }
    ];

    let messageIndex = 0;
    let isChatRunning = false;

    async function typeMessage() {
        if (messageIndex >= demoMessages.length) {
            messageIndex = 0;
            setTimeout(() => {
                chatBox.innerHTML = '';
                typeMessage();
            }, 5000);
            return;
        }

        const msg = demoMessages[messageIndex];
        
        // Show typing indicator
        typingIndicator.style.display = 'flex';
        await new Promise(resolve => setTimeout(resolve, 1500));
        typingIndicator.style.display = 'none';

        // Create message element
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${msg.type}`;
        msgDiv.textContent = msg.text;
        chatBox.appendChild(msgDiv);
        
        // Scroll to bottom
        chatBox.scrollTop = chatBox.scrollHeight;

        messageIndex++;
        setTimeout(typeMessage, 2000);
    }

    // Start chat when visible
    const chatObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !isChatRunning) {
            isChatRunning = true;
            typeMessage();
        }
    }, { threshold: 0.5 });

    chatObserver.observe(chatBox);
    
    showDemoBtn.addEventListener('click', () => {
        document.getElementById('how-it-works').scrollIntoView();
        if (!isChatRunning) {
            isChatRunning = true;
            chatBox.innerHTML = '';
            messageIndex = 0;
            typeMessage();
        }
    });

    // --- Testimonial Slider ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let testimonialInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startTestimonialSlider() {
        testimonialInterval = setInterval(nextSlide, 5000);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(testimonialInterval);
            showSlide(parseInt(dot.getAttribute('data-index')));
            startTestimonialSlider();
        });
    });

    startTestimonialSlider();

    // --- Contact Form Handling ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button');
        const originalBtnText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Simulate API call
        setTimeout(() => {
            submitBtn.textContent = 'Success! ✓';
            submitBtn.style.backgroundColor = '#2ecc71';
            formStatus.innerHTML = '<p style="color: #2ecc71; margin-top: 10px;">Thank you! Your message has been sent.</p>';
            contactForm.reset();

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
                submitBtn.style.backgroundColor = '';
                formStatus.innerHTML = '';
            }, 5000);
        }, 2000);
    });

    // --- Ripple Effect for Buttons ---
    const rippleButtons = document.querySelectorAll('.ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            let x = e.clientX - e.target.offsetLeft;
            let y = e.clientY - e.target.offsetTop;
            
            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.classList.add('ripple-span');
            this.appendChild(ripples);
            
            setTimeout(() => {
                ripples.remove();
            }, 1000);
        });
    });
});
