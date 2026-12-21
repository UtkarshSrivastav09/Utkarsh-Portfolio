// --- Project Case Study Data ---
const PROJECTS_DATA = {
    medai: {
        title: 'MedAI — Clinical Decision Support System',
        image: 'images/medai_dashboard.png',
        desc: 'Full-stack AI-powered Clinical Decision Support System helping radiologists analyze chest X-rays alongside patient vitals and medical history using Google Gemini Vision.',
        highlights: [
            'Multimodal AI radiology analysis with longitudinal patient-history comparison.',
            'AI-assisted teleconsultation, role-based access control (RBAC), and JWT auth.',
            'Automated PDF clinical report generation with human-in-the-loop validation.'
        ],
        tags: ['React.js', 'FastAPI', 'Python', 'Google Gemini Vision', 'SQLite'],
        live: 'https://med-ai-clinical-decision-support-sy.vercel.app/',
        github: 'https://github.com/UtkarshSrivastav09'
    },
    gramsetu: {
        title: 'GramSetu — Smart Panchayat Governance Platform',
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop',
        desc: 'Next-generation bilingual AI rural governance & agricultural welfare platform with instant crop diagnostics, geospatial outbreak radar, live mandi rates, and village works transparency.',
        highlights: [
            'Floating Sarpanch AI Voice Copilot (Groq Llama 3.3 + KVK Agronomy fallback) with Hindi speech recognition.',
            'AI Crop Doctor (Gemini 1.5 Flash Vision) & 5km MapLibre GL JS Outbreak Early Warning Radar.',
            'Village Works Tracker (15th Finance Commission), Agmarknet Mandi Calculator & Officer Command Desk.'
        ],
        tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini AI', 'Supabase', 'MapLibre'],
        live: 'https://panchayat-governance-system.vercel.app/login',
        github: 'https://github.com/UtkarshSrivastav09'
    },
    campusloop: {
        title: 'CampusLoop — AI-Powered Campus Platform',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop',
        desc: 'Unified MERN + AI student platform combining voice-enabled AI interview practice, AI exam notes generation, auto-refreshed 20+ LPA jobs, Lost & Found, and real-time chat.',
        highlights: [
            'Voice-enabled AI Interviewer with Resume PDF parsing and Confidence/Communication/Correctness scoring.',
            'Free AI Exam Notes Generator with automatic Mermaid diagrams, Recharts & Markdown/PDF export.',
            'Hourly Adzuna + RemoteOK job sync into MongoDB and 1-on-1 Socket.IO + Redis Pub/Sub real-time chat.'
        ],
        tags: ['React 19', 'Express 5', 'MongoDB', 'Socket.IO', 'Redis', 'Groq AI'],
        live: 'https://campus-loop-ai-powered-campus-platf.vercel.app/',
        github: 'https://github.com/UtkarshSrivastav09/CampusLoop---AI-Powered-Campus-Platform-for-Students'
    },
    venturepulse: {
        title: 'VenturePulse — AI Startup Idea Validator',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
        desc: 'Institutional-grade autonomous 8-agent web platform validating startup concepts, computing TAM/SAM/SOM sizing, benchmarking competitors, and compiling investment dossiers in under 6 seconds.',
        highlights: [
            'Dependency-optimized concurrent multi-threading (ThreadPoolExecutor) cutting 60s+ pipelines to ~5.7s.',
            'Executive Feasibility Scorecard (0–100%) with MoSCoW MVP roadmap, SWOT/risk playbooks & GTM strategy.',
            '1-click PDF, Markdown & JSON dossier exports plus multi-LLM failover (Gemini, Groq, OpenAI).'
        ],
        tags: ['React 19', 'FastAPI', 'Multi-Agent AI', 'ThreadPoolExecutor', 'Gemini / Groq'],
        live: 'https://team-pulse-isb-7-3.vercel.app/',
        github: 'https://github.com/UtkarshSrivastav09'
    },
    captcha: {
        title: 'Autonomous AI Captcha Agent',
        image: 'images/captcha_agent_bg.png',
        desc: 'Enterprise-grade Vision AI & human-evasion engine designed to analyze and solve complex visual web captchas.',
        highlights: [
            'Multimodal vision inference powered by Google Gemini API.',
            'Full-stack React & Node.js orchestration pipeline.'
        ],
        tags: ['React', 'Node.js', 'Gemini API', 'Vision AI'],
        live: 'https://sentinel-ai-autonomous-browser-evas.vercel.app',
        github: 'https://github.com/UtkarshSrivastav09'
    },
    smartcampus: {
        title: 'SmartCampus — Face Recognition Attendance',
        image: 'images/smart_campus_bg.png',
        desc: 'Real-time student attendance desktop application using Python, OpenCV, and the LBPH face-recognition algorithm.',
        highlights: [
            'Automated CSV attendance reporting, history tracking, and Matplotlib analytics dashboards.',
            'Integrated text-to-speech feedback and SQLite persistence via Tkinter.'
        ],
        tags: ['Python', 'OpenCV', 'Tkinter', 'SQLite', 'Matplotlib'],
        live: '',
        github: 'https://github.com/UtkarshSrivastav09'
    },
    langchain: {
        title: 'Chatbot-Using-Langchain',
        image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&auto=format&fit=crop',
        desc: 'Intelligent conversational agent built with LangChain, LLMs, and an interactive Streamlit interface.',
        highlights: [
            'Context-aware prompt chaining and memory management.',
            'Deployed live on Streamlit Cloud for instant interaction.'
        ],
        tags: ['Python', 'LangChain', 'LLMs', 'Streamlit'],
        live: 'https://chatbot-using-langchaingit-zemmrtasbahcwi59wfhdvp.streamlit.app/',
        github: 'https://github.com/UtkarshSrivastav09'
    },
    library: {
        title: 'Library Management System',
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&auto=format&fit=crop',
        desc: 'Comprehensive MERN platform for resource tracking, book inventory management, and administrative workflows.',
        highlights: [
            'Role-based admin dashboard for cataloging, issuing, and tracking books.',
            'Deployed on Vercel with responsive UI.'
        ],
        tags: ['MERN', 'MongoDB', 'React', 'Vercel'],
        live: 'https://library-management-system-major-pro.vercel.app/',
        github: 'https://github.com/UtkarshSrivastav09'
    },
    p2p: {
        title: 'P2P File Sharing On Local Network',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop',
        desc: 'Secure peer-to-peer data transfer system engineered for high-speed file sharing over local networks.',
        highlights: [
            'Direct TCP socket communication in Java without cloud intermediaries.',
            'Chunked binary transfer with integrity checks.'
        ],
        tags: ['Java', 'Sockets', 'Networking'],
        live: '',
        github: 'https://github.com/UtkarshSrivastav09'
    },
    hospital: {
        title: 'Hospital Management System',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop',
        desc: 'Complete healthcare web solution for managing appointments, doctors, and patient records.',
        highlights: [
            'Clean responsive UI for booking appointments and browsing departments.',
            'Structured patient and doctor information flows.'
        ],
        tags: ['Full Stack', 'Healthcare', 'UI/UX'],
        live: 'https://utkarshsrivastav09.github.io/Full-Stack_Hospital_Website/',
        github: 'https://github.com/UtkarshSrivastav09/Full-Stack_Hospital_Website'
    },
    tourism: {
        title: 'Tour & Tourism Website',
        image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop',
        desc: 'Responsive travel and destination discovery platform for global exploration and trip booking.',
        highlights: [
            'Interactive destination cards, smooth navigation, and mobile-first layout.'
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
        live: 'https://utkarshsrivastav09.github.io/Tour_And_Tourism_Website/',
        github: 'https://github.com/UtkarshSrivastav09/Tour_And_Tourism_Website'
    },
    imagegen: {
        title: 'AI Image Generator',
        image: 'images/image_generator_bg.png',
        desc: 'Modern image search & generation web app fetching high-resolution royalty-free visuals from the Pexels API.',
        highlights: [
            'Real-time API integration with dynamic grid rendering and download support.',
            'Built with clean HTML, Tailwind CSS, and vanilla JavaScript.'
        ],
        tags: ['HTML', 'Tailwind CSS', 'JavaScript', 'Pexels API'],
        live: 'https://utkarshsrivastav09.github.io/AI-Image-Generator-Using-API/',
        github: 'https://github.com/UtkarshSrivastav09/AI-Image-Generator-Using-API'
    }
};

// --- Three.js Background ---
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: '#00f2fe',
        transparent: true,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 3;

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth - 0.5) * 0.5;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 0.5;
    });

    const animate = () => {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.001;
        
        particlesMesh.position.x += (mouseX - particlesMesh.position.x) * 0.05;
        particlesMesh.position.y += (-mouseY - particlesMesh.position.y) * 0.05;

        renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// --- Interactions ---
const initInteractions = () => {
    // Menu Toggle
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar');

    if (menuIcon && navbar) {
        menuIcon.onclick = () => {
            menuIcon.classList.toggle('bx-x');
            navbar.classList.toggle('active');
        };
    }

    // Sticky Header
    window.onscroll = () => {
        const header = document.querySelector('.header');
        header.classList.toggle('sticky', window.scrollY > 100);

        // Active Link
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('header nav a');

        sections.forEach(sec => {
            const top = window.scrollY;
            const offset = sec.offsetTop - 150;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');

            if (top >= offset && top < offset + height) {
                navLinks.forEach(links => {
                    links.classList.remove('active');
                    document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
                });
            }
        });
    };

    // Typed.js Implementation
    const typed = new Typed('#typed-output', {
        strings: ['Full Stack Developer', 'Software Engineer', 'Java Developer', 'Problem Solver', 'Tech Enthusiast'],
        typeSpeed: 70,
        backSpeed: 70,
        backDelay: 1000,
        loop: true
    });

    const typedAbout = new Typed('#typed-about', {
        strings: ['Full Stack Developer', 'Java Specialist', 'Software Engineer', 'Fast Learner'],
        typeSpeed: 70,
        backSpeed: 70,
        backDelay: 1500,
        loop: true
    });

    // Swiper implementation
    const swiper = new Swiper(".myswiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        loop: true,
        speed: 550,
        observer: true,
        observeParents: true,
        watchSlidesProgress: true,
        touchRatio: 1.15,
        coverflowEffect: {
            rotate: 15,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        breakpoints: {
            320: {
                slidesPerView: 1.2,
                spaceBetween: 14,
                coverflowEffect: {
                    rotate: 0,
                    stretch: 0,
                    depth: 70,
                    modifier: 1,
                    slideShadows: false,
                }
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 24,
            }
        },
        autoplay: {
            delay: 2400,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        }
    });

    // Dynamic Copyright Year
    const yearSpan = document.querySelector('#current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Skills Category Filter
    const skillFilterBtns = document.querySelectorAll('.skill-filter-btn');
    const skillCards = document.querySelectorAll('.skill-card[data-category]');

    skillFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            skillFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            skillCards.forEach(card => {
                const match = filter === 'all' || card.getAttribute('data-category') === filter;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    // Explicit Show More New Tab Handler
    const skillMoreButtons = document.querySelectorAll('.skill-btn, .skill-main-more-btn');
    skillMoreButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.open('skills.html', '_blank', 'noopener,noreferrer');
        });
    });

    // Project Details Modal
    const pmOverlay = document.getElementById('projectModalOverlay');
    const pmCloseBtn = document.getElementById('pmCloseBtn');
    const pmImage = document.getElementById('pmImage');
    const pmTitle = document.getElementById('pmTitle');
    const pmDesc = document.getElementById('pmDesc');
    const pmHighlights = document.getElementById('pmHighlights');
    const pmTags = document.getElementById('pmTags');
    const pmLiveBtn = document.getElementById('pmLiveBtn');
    const pmGitHubBtn = document.getElementById('pmGitHubBtn');

    const closeProjectModal = () => {
        if (!pmOverlay) return;
        pmOverlay.classList.remove('open');
        pmOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    document.querySelectorAll('.portfolio-box[data-project]').forEach(box => {
        box.addEventListener('click', () => {
            const key = box.getAttribute('data-project');
            const data = PROJECTS_DATA[key];
            if (!data || !pmOverlay) return;

            pmImage.src = data.image;
            pmImage.alt = data.title;
            pmTitle.textContent = data.title;
            pmDesc.textContent = data.desc;

            pmHighlights.innerHTML = data.highlights.map(item => `<li>${item}</li>`).join('');
            pmTags.innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join('');

            if (data.live) {
                pmLiveBtn.href = data.live;
                pmLiveBtn.style.display = 'inline-flex';
            } else {
                pmLiveBtn.style.display = 'none';
            }

            pmGitHubBtn.href = data.github || 'https://github.com/UtkarshSrivastav09';

            pmOverlay.classList.add('open');
            pmOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    if (pmCloseBtn) pmCloseBtn.addEventListener('click', closeProjectModal);
    if (pmOverlay) {
        pmOverlay.addEventListener('click', (e) => {
            if (e.target === pmOverlay) closeProjectModal();
        });
    }

    // Certificate Lightbox Modal
    const cmOverlay = document.getElementById('certModalOverlay');
    const cmCloseBtn = document.getElementById('cmCloseBtn');
    const cmImage = document.getElementById('cmImage');
    const cmIssuer = document.getElementById('cmIssuer');
    const cmTitle = document.getElementById('cmTitle');

    const closeCertModal = () => {
        if (!cmOverlay) return;
        cmOverlay.classList.remove('open');
        cmOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (swiper && swiper.autoplay) swiper.autoplay.start();
    };

    document.querySelectorAll('.testimonial-slide').forEach(slide => {
        slide.addEventListener('click', () => {
            if (!cmOverlay) return;
            const img = slide.querySelector('img');
            const issuer = slide.querySelector('h3');
            const title = slide.querySelector('p');

            if (img) {
                cmImage.src = img.getAttribute('src');
                cmImage.alt = img.getAttribute('alt') || 'Certificate';
            }
            cmIssuer.textContent = issuer ? issuer.textContent : '';
            cmTitle.textContent = title ? title.textContent : '';

            if (swiper && swiper.autoplay) swiper.autoplay.stop();
            cmOverlay.classList.add('open');
            cmOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    if (cmCloseBtn) cmCloseBtn.addEventListener('click', closeCertModal);
    if (cmOverlay) {
        cmOverlay.addEventListener('click', (e) => {
            if (e.target === cmOverlay) closeCertModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
            closeCertModal();
            if (typeof closeQrModal === 'function') closeQrModal();
        }
    });

    // Animated Portfolio QR Modal
    const qrOverlay = document.getElementById('qrModalOverlay');
    const qrCloseBtn = document.getElementById('qrCloseBtn');
    const qrBox = document.getElementById('portfolioQrBox');
    const qrUrlText = document.getElementById('qrUrlText');
    const qrClickableLink = document.getElementById('qrClickableLink');
    const qrDownloadBtn = document.getElementById('qrDownloadBtn');
    const qrCopyBtn = document.getElementById('qrCopyBtn');

    const getPortfolioUrl = () => {
        const host = window.location.hostname;
        if (!host || host === 'localhost' || host === '127.0.0.1' || window.location.protocol === 'file:') {
            return 'https://utkarshsrivastav09.github.io/Utkarsh-Portfolio/';
        }
        return window.location.origin + window.location.pathname;
    };

    let qrGenerated = false;
    const closeQrModal = () => {
        if (!qrOverlay) return;
        qrOverlay.classList.remove('open');
        qrOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const openQrModal = () => {
        if (!qrOverlay) return;
        const portfolioUrl = getPortfolioUrl();
        if (qrUrlText) qrUrlText.textContent = portfolioUrl;
        if (qrClickableLink) qrClickableLink.href = portfolioUrl;

        if (!qrGenerated && qrBox && typeof QRCode !== 'undefined') {
            qrBox.innerHTML = '';
            new QRCode(qrBox, {
                text: portfolioUrl,
                width: 170,
                height: 170,
                colorDark: '#030816',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });
            qrGenerated = true;
        }

        qrOverlay.classList.add('open');
        qrOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    document.querySelectorAll('.qr-trigger-btn').forEach(btn => {
        btn.addEventListener('click', openQrModal);
    });

    if (qrCloseBtn) qrCloseBtn.addEventListener('click', closeQrModal);
    if (qrOverlay) {
        qrOverlay.addEventListener('click', (e) => {
            if (e.target === qrOverlay) closeQrModal();
        });
    }

    if (qrCopyBtn) {
        qrCopyBtn.addEventListener('click', async () => {
            const url = getPortfolioUrl();
            try {
                await navigator.clipboard.writeText(url);
                qrCopyBtn.innerHTML = "<i class='bx bx-check'></i> Copied!";
                setTimeout(() => {
                    qrCopyBtn.innerHTML = "<i class='bx bx-copy'></i> Copy Link";
                }, 1800);
            } catch {
                // Fallback if clipboard API is unavailable
                window.prompt('Copy your portfolio link:', url);
            }
        });
    }

    if (qrDownloadBtn) {
        qrDownloadBtn.addEventListener('click', () => {
            if (!qrBox) return;
            const canvas = qrBox.querySelector('canvas');
            const img = qrBox.querySelector('img');
            const dataUrl = canvas ? canvas.toDataURL('image/png') : (img ? img.src : '');
            if (!dataUrl) return;

            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = 'Utkarsh_Portfolio_QR.png';
            document.body.appendChild(link);
            link.click();
            link.remove();
        });
    }

    // Scroll Reveal Animations
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }

    // Contact Form AJAX + Structured Web3Forms Email Payload
    const contactForm = document.getElementById('contactForm');
    const contactSubmitBtn = document.getElementById('contactSubmitBtn');
    const formStatusToast = document.getElementById('formStatusToast');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const firstName = (formData.get('First Name') || '').toString().trim();
            const lastName = (formData.get('Last Name') || '').toString().trim();
            const fullName = `${firstName} ${lastName}`.trim() || 'Portfolio Visitor';
            const email = (formData.get('Email Address') || '').toString().trim();
            const phone = (formData.get('Phone Number') || '').toString().trim() || 'Not provided';
            const userSubject = (formData.get('Subject') || '').toString().trim() || 'General Inquiry';
            const message = (formData.get('Message') || '').toString().trim();

            const payload = {
                access_key: formData.get('access_key'),
                botcheck: formData.get('botcheck') ? true : false,
                subject: `[Portfolio] ${userSubject} — from ${fullName}`,
                from_name: `${fullName} (Utkarsh Portfolio)`,
                replyto: email,
                'Sender Name': fullName,
                'Email': email,
                'Phone': phone,
                'Inquiry Topic': userSubject,
                'Submitted At': new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
                'Message': message
            };

            if (contactSubmitBtn) {
                contactSubmitBtn.disabled = true;
                contactSubmitBtn.textContent = 'Sending...';
            }
            if (formStatusToast) {
                formStatusToast.className = 'form-status-toast';
                formStatusToast.textContent = '';
            }

            try {
                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify(payload)
                });
                const result = await res.json();

                if (res.ok && result.success) {
                    contactForm.reset();
                    if (formStatusToast) {
                        formStatusToast.className = 'form-status-toast success';
                        formStatusToast.innerHTML = "<i class='bx bx-check-circle'></i> Message sent! I'll reply shortly.";
                    }
                } else {
                    throw new Error(result.message || 'Submission failed');
                }
            } catch (err) {
                if (formStatusToast) {
                    formStatusToast.className = 'form-status-toast error';
                    formStatusToast.innerHTML = "<i class='bx bx-error-circle'></i> Could not send. Please email directly.";
                }
            } finally {
                if (contactSubmitBtn) {
                    contactSubmitBtn.disabled = false;
                    contactSubmitBtn.textContent = 'Send Message';
                }
            }
        });
    }
};

// --- Initialization ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

window.addEventListener('DOMContentLoaded', () => {
    initThreeJS();
    initInteractions();
});
