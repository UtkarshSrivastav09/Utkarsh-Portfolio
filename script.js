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

document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Toggle (Light / Dark Mode) ---
    const htmlEl = document.documentElement;
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const themeLabel = document.getElementById('themeLabel');

    const applyTheme = (theme) => {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
        }
        if (themeLabel) {
            themeLabel.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
        }
    };

    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
        });
    }

    // --- Sticky Header Scroll State ---
    const siteHeader = document.getElementById('siteHeader');
    const updateHeaderScroll = () => {
        if (siteHeader) {
            siteHeader.classList.toggle('scrolled', window.scrollY > 60);
        }
    };
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    updateHeaderScroll();

    // --- Scroll-Scrubbed Word Color Highlight on Editorial About ---
    const scrollStoryText = document.getElementById('scrollStoryText');
    if (scrollStoryText) {
        const accentWords = new Set([
            'Software', 'Engineer', 'Full', 'Stack', 'Developer',
            'Java,', 'Python,', 'React.js,', 'FastAPI.', 'MCA',
            'AI', 'multi-agent', 'Edunet', 'Foundation', 'Infosys',
            'Springboard', '690+', 'LeetCode', 'SIH', '2026', 'SRIJAN', '2K26.'
        ]);
        const words = scrollStoryText.textContent.trim().split(/\s+/);
        scrollStoryText.innerHTML = words.map(w => {
            const cls = accentWords.has(w) ? 's-word accent-word' : 's-word';
            return `<span class="${cls}">${w}</span>`;
        }).join(' ');

        const wordSpans = scrollStoryText.querySelectorAll('.s-word');
        const updateStoryColor = () => {
            const rect = scrollStoryText.getBoundingClientRect();
            const vh = window.innerHeight;
            const start = vh * 0.85;
            const end = vh * 0.25;
            const raw = (start - rect.top) / (start - end + rect.height * 0.45);
            const progress = Math.min(1, Math.max(0.06, raw));
            const litCount = Math.round(progress * wordSpans.length);
            wordSpans.forEach((span, idx) => {
                span.classList.toggle('lit', idx < litCount);
            });
        };
        window.addEventListener('scroll', updateStoryColor, { passive: true });
        updateStoryColor();
    }

    // --- Hero Portrait Parallax + Velocity Blur & Per-Char Name Magnetic Hover (rfernz.biz) ---
    const heroSection = document.getElementById('hero');
    const heroPortrait = document.querySelector('.hero-portrait');
    const portraitBlurNode = document.getElementById('portrait-blur-node');
    const heroNameEl = document.getElementById('heroName');
    const svgDefs = document.getElementById('svgMotionFilters');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (heroSection && heroNameEl && !reducedMotion && finePointer) {
        const rawName = heroNameEl.textContent.trim();
        heroNameEl.innerHTML = '';
        const charNodes = [];
        const svgNS = 'http://www.w3.org/2000/svg';

        [...rawName].forEach((ch, idx) => {
            if (ch === ' ') {
                const space = document.createElement('span');
                space.className = 'char-space';
                space.innerHTML = '&nbsp;';
                heroNameEl.appendChild(space);
                return;
            }
            const clip = document.createElement('span');
            clip.className = 'char-clip';
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = ch;
            clip.appendChild(span);
            heroNameEl.appendChild(clip);

            let blurEl = null;
            const filterId = `char-hblur-${idx}`;
            if (svgDefs) {
                const filter = document.createElementNS(svgNS, 'filter');
                filter.setAttribute('id', filterId);
                filter.setAttribute('x', '-35%');
                filter.setAttribute('y', '-15%');
                filter.setAttribute('width', '170%');
                filter.setAttribute('height', '130%');
                blurEl = document.createElementNS(svgNS, 'feGaussianBlur');
                blurEl.setAttribute('in', 'SourceGraphic');
                blurEl.setAttribute('stdDeviation', '0 0');
                filter.appendChild(blurEl);
                svgDefs.appendChild(filter);
            }

            charNodes.push({
                el: span,
                filterId,
                blurEl,
                tx: 0,
                ty: 0,
                sx: 1,
                b: 0
            });
        });

        let pointerActive = false;
        let pointerX = 0;
        let pointerY = 0;
        let lastPointerX = 0;
        let speedX = 0;
        let targetPx = 0;
        let targetPy = 0;
        let currentPx = 0;
        let currentPy = 0;
        let portraitBlur = 0;
        let rafId = null;

        const tickHeroMotion = () => {
            speedX *= 0.86;
            const pScale = pointerActive ? 1.025 : 1;

            currentPx += (targetPx - currentPx) * 0.08;
            currentPy += (targetPy - currentPy) * 0.08;

            const targetPortraitBlur = pointerActive ? Math.min(speedX * 0.75, 11) : 0;
            portraitBlur += (targetPortraitBlur - portraitBlur) * 0.16;

            if (heroPortrait) {
                heroPortrait.style.transform = `translate3d(${currentPx.toFixed(2)}px, ${currentPy.toFixed(2)}px, 0) scale(${pScale})`;
                if (portraitBlurNode) {
                    if (portraitBlur > 0.08) {
                        portraitBlurNode.setAttribute('stdDeviation', `${portraitBlur.toFixed(2)} 0`);
                        heroPortrait.style.filter = 'url(#portrait-motion-blur)';
                    } else {
                        portraitBlurNode.setAttribute('stdDeviation', '0 0');
                        heroPortrait.style.filter = 'none';
                    }
                }
            }

            const radius = Math.max(150, window.innerWidth * 0.14);
            let stillMoving = pointerActive || Math.abs(currentPx) > 0.05 || Math.abs(currentPy) > 0.05 || portraitBlur > 0.08;

            charNodes.forEach(c => {
                let targetTx = 0;
                let targetTy = 0;
                let targetSx = 1;
                let targetB = 0;

                if (pointerActive) {
                    const rect = c.el.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const cy = rect.top + rect.height / 2;
                    const dx = pointerX - cx;
                    const dy = pointerY - cy;
                    const dist = Math.hypot(dx, dy);

                    if (dist < radius) {
                        const influence = Math.pow(1 - dist / radius, 1.6);
                        targetTx = -(dx / Math.max(dist, 1)) * influence * 10;
                        targetTy = -influence * 10;
                        targetSx = 1 + influence * 0.09;
                        targetB = influence * 5.2 + Math.min(speedX * 0.35, 4) * influence;
                    }
                }

                c.tx += (targetTx - c.tx) * 0.18;
                c.ty += (targetTy - c.ty) * 0.18;
                c.sx += (targetSx - c.sx) * 0.18;
                c.b += (targetB - c.b) * 0.2;

                c.el.style.transform = `translate3d(${c.tx.toFixed(2)}px, ${c.ty.toFixed(2)}px, 0) scaleX(${c.sx.toFixed(3)})`;
                if (c.blurEl) {
                    if (c.b > 0.08) {
                        c.blurEl.setAttribute('stdDeviation', `${c.b.toFixed(2)} 0`);
                        c.el.style.filter = `url(#${c.filterId})`;
                    } else {
                        c.blurEl.setAttribute('stdDeviation', '0 0');
                        c.el.style.filter = 'none';
                    }
                }

                if (Math.abs(c.tx) > 0.05 || Math.abs(c.ty) > 0.05 || Math.abs(c.sx - 1) > 0.002 || c.b > 0.08) {
                    stillMoving = true;
                }
            });

            if (stillMoving) {
                rafId = requestAnimationFrame(tickHeroMotion);
            } else {
                rafId = null;
            }
        };

        const ensureRaf = () => {
            if (!rafId) rafId = requestAnimationFrame(tickHeroMotion);
        };

        heroSection.addEventListener('pointermove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            if (pointerActive) {
                speedX = Math.min(Math.abs(e.clientX - lastPointerX) * 0.42, 16);
            }
            pointerActive = true;
            pointerX = e.clientX;
            pointerY = e.clientY;
            lastPointerX = e.clientX;
            targetPx = -nx * 14;
            targetPy = -ny * 8;
            ensureRaf();
        });

        heroSection.addEventListener('pointerleave', () => {
            pointerActive = false;
            targetPx = 0;
            targetPy = 0;
            ensureRaf();
        });
    }

    // --- Custom Cursor (Desktop) ---
    const cursorEl = document.getElementById('customCursor');
    const cursorLabel = document.getElementById('cursorLabel');
    if (cursorEl && window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursorEl.classList.add('active');
            cursorEl.style.left = `${e.clientX}px`;
            cursorEl.style.top = `${e.clientY}px`;
        });
        document.addEventListener('mouseleave', () => cursorEl.classList.remove('active'));

        document.querySelectorAll('[data-cursor]').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorEl.classList.add('pill');
                if (cursorLabel) cursorLabel.textContent = el.getAttribute('data-cursor') || 'VIEW';
            });
            el.addEventListener('mouseleave', () => {
                cursorEl.classList.remove('pill');
                if (cursorLabel) cursorLabel.textContent = '';
            });
        });
    }

    // --- Scroll-Driven S-Curve Journey Timeline ---
    const journeyTimeline = document.getElementById('journeyTimeline');
    const progressPath = document.getElementById('journeyProgressPath');
    const journeyMarker = document.getElementById('journeyMarker');

    if (journeyTimeline && progressPath) {
        const pathLength = progressPath.getTotalLength();
        progressPath.style.strokeDasharray = pathLength;
        progressPath.style.strokeDashoffset = pathLength;

        const updateJourney = () => {
            const rect = journeyTimeline.getBoundingClientRect();
            const vh = window.innerHeight;
            const total = rect.height + vh * 0.4;
            const current = vh * 0.65 - rect.top;
            const progress = Math.max(0, Math.min(1, current / total));

            progressPath.style.strokeDashoffset = pathLength * (1 - progress);
            if (journeyMarker) {
                const pt = progressPath.getPointAtLength(pathLength * progress);
                journeyMarker.setAttribute('cx', pt.x);
                journeyMarker.setAttribute('cy', pt.y);
            }
        };

        window.addEventListener('scroll', updateJourney, { passive: true });
        updateJourney();
    }

    // --- Certifications Scroll-Driven Horizontal Rail (masabqurban.com) ---
    const certsSection = document.getElementById('certifications');
    const certsTrack = document.getElementById('certsRailTrack');
    const certCards = document.querySelectorAll('.cert-rail-card');

    if (certsSection && certsTrack) {
        const updateCertsRail = () => {
            if (window.innerWidth <= 900) {
                certsTrack.style.transform = 'none';
                certCards.forEach(c => {
                    c.style.opacity = '1';
                    c.style.transform = 'none';
                });
                return;
            }

            const rect = certsSection.getBoundingClientRect();
            const scrollable = certsSection.offsetHeight - window.innerHeight;
            if (scrollable <= 0) return;

            const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
            const maxShift = Math.max(0, certsTrack.scrollWidth - window.innerWidth);
            certsTrack.style.transform = `translate3d(${-(progress * maxShift).toFixed(2)}px, 0, 0)`;

            // Per-card vertical rise-in (Card 1 starts visible; Cards 2+ rise from 28vh -> 0)
            const vh = window.innerHeight;
            const vw = window.innerWidth;
            certCards.forEach((card, idx) => {
                if (idx === 0) {
                    card.style.opacity = '1';
                    card.style.transform = 'translate3d(0, 0, 0)';
                    return;
                }
                const cRect = card.getBoundingClientRect();
                const enter = Math.max(0, Math.min(1, (vw * 1.05 - cRect.left) / (vw * 0.45)));
                const eased = 1 - Math.pow(1 - enter, 2.2);
                const riseVh = (1 - eased) * 28;
                card.style.opacity = eased.toFixed(3);
                card.style.transform = `translate3d(0, ${riseVh.toFixed(2)}vh, 0)`;
            });
        };

        window.addEventListener('scroll', updateCertsRail, { passive: true });
        window.addEventListener('resize', updateCertsRail);
        updateCertsRail();
    }

    // --- Project Details Modal ---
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

    document.querySelectorAll('.project-row[data-project]').forEach(row => {
        row.addEventListener('click', () => {
            const data = PROJECTS_DATA[row.getAttribute('data-project')];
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
    if (pmOverlay) pmOverlay.addEventListener('click', (e) => { if (e.target === pmOverlay) closeProjectModal(); });

    // --- Certificate Lightbox Modal ---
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
    };

    document.querySelectorAll('.cert-rail-card').forEach(card => {
        card.addEventListener('click', () => {
            if (!cmOverlay) return;
            const img = card.querySelector('img');
            const issuer = card.querySelector('h4');
            const title = card.querySelector('p');
            if (img) {
                cmImage.src = img.getAttribute('src');
                cmImage.alt = img.getAttribute('alt') || 'Certificate';
            }
            cmIssuer.textContent = issuer ? issuer.textContent : '';
            cmTitle.textContent = title ? title.textContent : '';
            cmOverlay.classList.add('open');
            cmOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    if (cmCloseBtn) cmCloseBtn.addEventListener('click', closeCertModal);
    if (cmOverlay) cmOverlay.addEventListener('click', (e) => { if (e.target === cmOverlay) closeCertModal(); });

    // --- Fullscreen Resume Modal ---
    const resumeModalOverlay = document.getElementById('resumeModalOverlay');
    const resumeModalCanvas = document.getElementById('resumeModalCanvas');
    const rmBody = document.getElementById('rmBody');
    const rmCloseBtn = document.getElementById('rmCloseBtn');
    const openResumeModalBtn = document.getElementById('openResumeModalBtn');

    let resumeModalRendered = false;

    const closeResumeModal = () => {
        if (!resumeModalOverlay) return;
        resumeModalOverlay.classList.remove('open');
        resumeModalOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const openResumeModal = async () => {
        if (!resumeModalOverlay) return;
        resumeModalOverlay.classList.add('open');
        resumeModalOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        if (!resumeModalRendered && resumeModalCanvas && rmBody && typeof pdfjsLib !== 'undefined') {
            try {
                pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                const pdf = await pdfjsLib.getDocument('Utkarsh_Srivastav_Resume_MCA.pdf').promise;
                const page = await pdf.getPage(1);
                const width = Math.min(rmBody.clientWidth - 24 || 800, 860);
                const baseViewport = page.getViewport({ scale: 1 });
                const scale = (width / baseViewport.width) * Math.min(window.devicePixelRatio || 1, 2);
                const viewport = page.getViewport({ scale });
                resumeModalCanvas.width = viewport.width;
                resumeModalCanvas.height = viewport.height;
                await page.render({ canvasContext: resumeModalCanvas.getContext('2d'), viewport }).promise;
                resumeModalRendered = true;
            } catch {
                rmBody.classList.add('use-fallback');
            }
        } else if (rmBody && typeof pdfjsLib === 'undefined') {
            rmBody.classList.add('use-fallback');
        }
    };

    if (openResumeModalBtn) openResumeModalBtn.addEventListener('click', openResumeModal);
    if (rmCloseBtn) rmCloseBtn.addEventListener('click', closeResumeModal);
    if (resumeModalOverlay) resumeModalOverlay.addEventListener('click', (e) => { if (e.target === resumeModalOverlay) closeResumeModal(); });

    // --- Animated Portfolio QR Modal ---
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
        const url = getPortfolioUrl();
        if (qrUrlText) qrUrlText.textContent = url;
        if (qrClickableLink) qrClickableLink.href = url;

        if (!qrGenerated && qrBox && typeof QRCode !== 'undefined') {
            qrBox.innerHTML = '';
            new QRCode(qrBox, {
                text: url,
                width: 165,
                height: 165,
                colorDark: '#141413',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });
            qrGenerated = true;
        }
        qrOverlay.classList.add('open');
        qrOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    document.querySelectorAll('.qr-trigger-btn').forEach(btn => btn.addEventListener('click', openQrModal));
    if (qrCloseBtn) qrCloseBtn.addEventListener('click', closeQrModal);
    if (qrOverlay) qrOverlay.addEventListener('click', (e) => { if (e.target === qrOverlay) closeQrModal(); });

    if (qrCopyBtn) {
        qrCopyBtn.addEventListener('click', async () => {
            const url = getPortfolioUrl();
            try {
                await navigator.clipboard.writeText(url);
                qrCopyBtn.textContent = 'COPIED!';
                setTimeout(() => { qrCopyBtn.textContent = 'COPY LINK'; }, 1800);
            } catch {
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

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
            closeCertModal();
            closeResumeModal();
            closeQrModal();
        }
    });

    // --- Live IST Clock in Footer ---
    const liveTimeEl = document.getElementById('liveTimeIST');
    const updateISTTime = () => {
        if (!liveTimeEl) return;
        const formatted = new Date().toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        }).toLowerCase();
        liveTimeEl.textContent = `${formatted} IST`;
    };
    updateISTTime();
    setInterval(updateISTTime, 30000);

    // --- Contact Form AJAX + Structured Web3Forms Payload ---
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
                contactSubmitBtn.textContent = 'SENDING...';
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
            } catch {
                if (formStatusToast) {
                    formStatusToast.className = 'form-status-toast error';
                    formStatusToast.innerHTML = "<i class='bx bx-error-circle'></i> Could not send. Please email directly.";
                }
            } finally {
                if (contactSubmitBtn) {
                    contactSubmitBtn.disabled = false;
                    contactSubmitBtn.textContent = 'SEND MESSAGE →';
                }
            }
        });
    }
});
