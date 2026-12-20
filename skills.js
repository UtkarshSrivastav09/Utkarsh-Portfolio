// =====================================================
// SKILLS MATRIX INTERACTIVE ENGINE
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    initThreeJS();
    initSkillModal();
    initSearchAndFilters();
    initCyberSwitches();
    initViewToggle();
});

// --- Three.js Particle Background ---
function initThreeJS() {
    const container = document.getElementById('canvas-container');
    if (!container || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1800;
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
        mouseX = (event.clientX / window.innerWidth - 0.5) * 0.4;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 0.4;
    });

    const animate = () => {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y += 0.0008;
        particlesMesh.rotation.x += 0.0006;
        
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
}

// --- Skill Details Metadata Dictionary ---
const skillDatabase = {
    'java': {
        name: 'Java',
        category: 'Programming Languages',
        demand: '98% (Enterprise Core)',
        level: 'Advanced / Specialization',
        projects: 'Enterprise backend, Spring Boot Microservices, Object-Oriented Architecture',
        tags: ['JDK 17/21', 'Multithreading', 'JVM Internals', 'Collections Framework', 'OOP']
    },
    'javascript': {
        name: 'JavaScript',
        category: 'Programming Languages',
        demand: '99% (Universal Web Standard)',
        level: 'Proficient',
        projects: 'Dynamic UI logic, Event-driven asynchronous web apps, Node.js scripts',
        tags: ['ES6+', 'Async/Await', 'DOM Manipulation', 'Event Loop', 'JSON API Integration']
    },
    'python': {
        name: 'Python',
        category: 'Programming Languages',
        demand: '96% (AI / Data / Scripting)',
        level: 'Proficient',
        projects: 'SmartCampus Face Recognition, LangChain Chatbots, OpenCV scripts',
        tags: ['Computer Vision', 'OpenCV', 'LangChain', 'Automation', 'Data Wrangling']
    },
    'php': {
        name: 'PHP',
        category: 'Programming Languages',
        demand: '85% (Server Web Tech)',
        level: 'Intermediate',
        projects: 'Server-side web scripting and legacy/content management systems',
        tags: ['Backend Scripting', 'MySQL Connectivity', 'Session Management']
    },
    'c': {
        name: 'C Language',
        category: 'Programming Languages',
        demand: '90% (Low-level CS Foundation)',
        level: 'Proficient (Academic Core)',
        projects: 'System-level memory management, pointers, and fundamental algorithmic structures',
        tags: ['Memory Management', 'Pointers', 'Data Structures', 'Algorithms']
    },
    'typescript': {
        name: 'TypeScript',
        category: 'Programming Languages',
        demand: '97% (Modern Frontend Standard)',
        level: 'Proficient',
        projects: 'Type-safe React applications, enterprise interfaces, and robust client modules',
        tags: ['Static Typing', 'Interfaces', 'Generics', 'React + TSX']
    },
    'shell': {
        name: 'Shell Script',
        category: 'Programming Languages',
        demand: '92% (DevOps & Automation)',
        level: 'Intermediate',
        projects: 'Linux automation, build pipelines, terminal productivity, and environment scripting',
        tags: ['Bash', 'Unix Utilities', 'Automation Scripts', 'CLI']
    },
    'angular': {
        name: 'Angular',
        category: 'Frontend Tools',
        demand: '89% (Enterprise SPA Framework)',
        level: 'Working Knowledge',
        projects: 'Structured single page applications with component-based modular architecture',
        tags: ['TypeScript', 'Components', 'RxJS', 'Dependency Injection']
    },
    'react': {
        name: 'React.js',
        category: 'Frontend Tools',
        demand: '99% (Dominant UI Library)',
        level: 'Advanced',
        projects: 'MedAI Clinical Support, Sentinel AI Captcha Agent, Portfolio Web Apps',
        tags: ['React Hooks', 'State Management', 'Component Lifecycle', 'Virtual DOM', 'Vite']
    },
    'css3': {
        name: 'CSS3',
        category: 'Frontend Tools',
        demand: '95% (Web Presentation Core)',
        level: 'Advanced',
        projects: 'Glassmorphism UI, Responsive Flex/Grid layouts, Neon glow and keyframe animations',
        tags: ['Flexbox', 'CSS Grid', 'Custom Properties', 'Animations', 'Media Queries']
    },
    'bootstrap': {
        name: 'Bootstrap',
        category: 'Frontend Tools',
        demand: '88% (Rapid UI Framework)',
        level: 'Proficient',
        projects: 'Rapid prototype dashboards and standardized responsive grid layouts',
        tags: ['Grid System', 'Utility Classes', 'Responsive Components']
    },
    'html5': {
        name: 'HTML5',
        category: 'Frontend Tools',
        demand: '99% (Semantic Web Standard)',
        level: 'Expert',
        projects: 'Semantic structure, accessibility standards, audio/video integration, Web APIs',
        tags: ['Semantic Tags', 'Web Accessibility (a11y)', 'Canvas API', 'SEO Structure']
    },
    'jquery': {
        name: 'jQuery',
        category: 'Frontend Tools',
        demand: '80% (DOM & Ajax Utility)',
        level: 'Proficient',
        projects: 'DOM traversal, lightweight event handlers, and legacy integration',
        tags: ['DOM Selection', 'Ajax Requests', 'Event Chaining']
    },
    'tailwind': {
        name: 'Tailwind CSS',
        category: 'Frontend Tools',
        demand: '96% (Modern Utility CSS)',
        level: 'Proficient',
        projects: 'Modern, clean, utility-first interfaces with responsive speed and precision',
        tags: ['Utility Classes', 'JIT Engine', 'Dark Mode', 'Component Styling']
    },
    'springboot': {
        name: 'Spring Boot',
        category: 'Backend Tools',
        demand: '98% (Enterprise Java Leader)',
        level: 'Advanced / Specialization',
        projects: 'Production-ready REST APIs, microservice design, security & JPA integration',
        tags: ['Spring MVC', 'Spring Data JPA', 'Spring Security', 'REST APIs', 'Hibernate']
    },
    'spring': {
        name: 'Spring Framework',
        category: 'Backend Tools',
        demand: '95% (Java Enterprise Core)',
        level: 'Advanced',
        projects: 'Inversion of Control (IoC), Dependency Injection (DI), and enterprise wiring',
        tags: ['IoC Container', 'Dependency Injection', 'Aspect-Oriented Programming (AOP)']
    },
    'nodejs': {
        name: 'Node.js',
        category: 'Backend Tools',
        demand: '97% (Asynchronous Runtime)',
        level: 'Proficient',
        projects: 'Sentinel AI Backend, REST endpoints, backend automation, event-driven services',
        tags: ['V8 Engine', 'Event Loop', 'NPM Ecosystem', 'File System / Streams']
    },
    'laravel': {
        name: 'Laravel',
        category: 'Backend Tools',
        demand: '87% (PHP MVC Framework)',
        level: 'Intermediate',
        projects: 'Model-View-Controller backend structures and database migrations',
        tags: ['Eloquent ORM', 'Routing', 'Blade Templates', 'Middleware']
    },
    'express': {
        name: 'Express.js',
        category: 'Backend Tools',
        demand: '96% (Node.js Standard Server)',
        level: 'Proficient',
        projects: 'Lightweight REST APIs, CORS middleware, JWT authentication, and JSON handling',
        tags: ['REST Endpoints', 'Middleware', 'Route Handlers', 'CORS & Auth']
    },
    'hibernate': {
        name: 'Hibernate ORM',
        category: 'Backend Tools',
        demand: '93% (Java ORM Standard)',
        level: 'Proficient',
        projects: 'Relational database mapping, transaction management, and HQL query optimization',
        tags: ['JPA', 'Entity Mapping', 'HQL', 'Caching', 'Relationships']
    },
    'django': {
        name: 'Django',
        category: 'Backend Tools',
        demand: '91% (Python High-Level Web)',
        level: 'Intermediate',
        projects: 'Secure Python backend applications, built-in ORM, and admin dashboard design',
        tags: ['Django ORM', 'Admin Interface', 'Security Middleware', 'Templates']
    },
    'sql': {
        name: 'SQL',
        category: 'Data Related',
        demand: '99% (Relational Data Standard)',
        level: 'Advanced',
        projects: 'Complex multi-table queries, subqueries, indexing, constraints, and aggregation',
        tags: ['Joins', 'Aggregations', 'Indexes', 'Subqueries', 'Views & Triggers']
    },
    'mysql': {
        name: 'MySQL',
        category: 'Data Related',
        demand: '97% (Relational Database)',
        level: 'Advanced',
        projects: 'Enterprise backend databases, normalized schemas, and fast transactional storage',
        tags: ['Schema Normalization', 'ACID Compliance', 'Stored Procedures', 'Indexing']
    },
    'mongodb': {
        name: 'MongoDB',
        category: 'Data Related',
        demand: '96% (NoSQL Industry Standard)',
        level: 'Proficient',
        projects: 'MongoDB Atlas cloud database, document-oriented storage for modern web apps',
        tags: ['BSON Documents', 'Mongoose ODM', 'Aggregation Pipelines', 'Atlas Cloud']
    },
    'sqlite': {
        name: 'SQLite',
        category: 'Data Related',
        demand: '92% (Embedded Database)',
        level: 'Proficient',
        projects: 'Lightweight local storage for Python/SmartCampus attendance logs and local apps',
        tags: ['Zero-Configuration', 'Embedded Storage', 'Lightweight ACID']
    },
    'talend': {
        name: 'Talend',
        category: 'Data Related',
        demand: '84% (ETL & Integration)',
        level: 'Intermediate',
        projects: 'Data extraction, transformation, loading (ETL), and data pipeline management',
        tags: ['ETL Pipelines', 'Data Cleansing', 'Integration Jobs']
    },
    'r': {
        name: 'R Language',
        category: 'Data Related',
        demand: '86% (Statistical Computing)',
        level: 'Intermediate',
        projects: 'Academic statistical computing, data analysis, and distribution modeling',
        tags: ['Statistical Analysis', 'Data Plots', 'Vector Operations']
    },
    'json': {
        name: 'JSON',
        category: 'Data Related',
        demand: '99% (Data Interchange Standard)',
        level: 'Expert',
        projects: 'RESTful API payloads, configuration files, and seamless cross-platform data flow',
        tags: ['Data Serialization', 'REST Payloads', 'Schema Validation']
    },
    'intellij': {
        name: 'IntelliJ IDEA',
        category: 'IDEs & Software',
        demand: '98% (Premier Java IDE)',
        level: 'Expert / Primary Tool',
        projects: 'Primary development environment for Java, Spring Boot, and enterprise engineering',
        tags: ['Debugging', 'Maven/Gradle Integration', 'Refactoring Tools', 'Profiler']
    },
    'vscode': {
        name: 'VS Code',
        category: 'IDEs & Software',
        demand: '99% (Universal Code Editor)',
        level: 'Expert / Daily Driver',
        projects: 'Primary frontend, Python, and full stack web development hub',
        tags: ['Extensions Ecosystem', 'Integrated Terminal', 'Git Lens', 'Live Server']
    },
    'android': {
        name: 'Android Studio',
        category: 'IDEs & Software',
        demand: '90% (Mobile Dev Hub)',
        level: 'Intermediate',
        projects: 'Mobile app development, emulator testing, and Java/Kotlin workspace setup',
        tags: ['Android SDK', 'Gradle Build', 'Device Emulation', 'Layout Inspector']
    },
    'jupyter': {
        name: 'Jupyter Notebook',
        category: 'IDEs & Software',
        demand: '94% (Data & AI Prototyping)',
        level: 'Proficient',
        projects: 'AI/ML experiments, data visual exploration, and algorithm validation',
        tags: ['Interactive Computing', 'Markdown Documentation', 'NumPy/Pandas Integration']
    },
    'office': {
        name: 'Microsoft Office',
        category: 'IDEs & Software',
        demand: '92% (Productivity Suite)',
        level: 'Proficient',
        projects: 'Technical documentation, executive presentations, project spreadsheets, and reports',
        tags: ['Excel Formulas', 'PowerPoint Slide Decks', 'Word Technical Specs']
    },
    'postman': {
        name: 'Postman',
        category: 'IDEs & Software',
        demand: '98% (API Testing Standard)',
        level: 'Advanced',
        projects: 'REST endpoint testing, payload inspection, API documentation, and test collections',
        tags: ['API Automation', 'Collection Runs', 'Environment Variables', 'Mocking']
    },
    'eclipse': {
        name: 'Eclipse IDE',
        category: 'IDEs & Software',
        demand: '88% (Java Development IDE)',
        level: 'Proficient',
        projects: 'Academic Java development, servlet configuration, and legacy enterprise projects',
        tags: ['Java EE', 'Tomcat Server Integration', 'Workspace Management']
    },
    'reactnative': {
        name: 'React Native',
        category: 'Other Tools',
        demand: '94% (Cross-Platform Mobile)',
        level: 'Intermediate',
        projects: 'Cross-platform mobile applications leveraging shared React architecture',
        tags: ['Mobile Components', 'Native Bridges', 'Cross-Platform UI']
    },
    'git': {
        name: 'Git',
        category: 'Other Tools',
        demand: '99% (Version Control Standard)',
        level: 'Advanced',
        projects: 'Branching strategies, commit history, merge conflict resolution, and git workflows',
        tags: ['Branching', 'Rebase / Merge', 'Version Control', 'CLI Commits']
    },
    'github': {
        name: 'GitHub',
        category: 'Other Tools',
        demand: '99% (Collaboration & CI/CD)',
        level: 'Advanced',
        projects: 'Open-source repository management, GitHub Actions, project issues, and deployment',
        tags: ['Pull Requests', 'GitHub Pages', 'Actions CI/CD', 'Code Review']
    },
    'wordpress': {
        name: 'WordPress',
        category: 'Other Tools',
        demand: '87% (Content Management)',
        level: 'Proficient',
        projects: 'CMS setup, theme customization, and client website deployment',
        tags: ['CMS Architecture', 'Plugins', 'Themes', 'Content Publishing']
    },
    'ubuntu': {
        name: 'Ubuntu / Linux',
        category: 'Other Tools',
        demand: '97% (Production Server OS)',
        level: 'Proficient',
        projects: 'Linux command line, package management (apt), server deployment, and file permissions',
        tags: ['Bash CLI', 'Systemd Services', 'Permissions (chmod/chown)', 'Server Deployment']
    },
    'selenium': {
        name: 'Selenium',
        category: 'Other Tools',
        demand: '93% (Test Automation Engine)',
        level: 'Proficient',
        projects: 'Automated browser evasion testing, end-to-end web testing, and web scraping',
        tags: ['WebDriver', 'Automated Testing', 'DOM Selectors', 'Browser Interaction']
    },
    'powershell': {
        name: 'PowerShell',
        category: 'Other Tools',
        demand: '91% (Windows System Automation)',
        level: 'Proficient',
        projects: 'Windows scripting, environment configuration, command line execution, and dev pipelines',
        tags: ['Cmdlets', 'Pipeline Scripting', 'System Administration']
    }
};

// --- Interactive Skill Detail Modal ---
function initSkillModal() {
    const modalOverlay = document.getElementById('skillModalOverlay');
    const closeBtn = document.getElementById('modalCloseBtn');
    const skillPills = document.querySelectorAll('.skill-pill');

    if (!modalOverlay || !closeBtn) return;

    skillPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const skillKey = pill.getAttribute('data-skill');
            const data = skillDatabase[skillKey];
            if (!data) return;

            // Fill Modal Content
            document.getElementById('modalSkillName').textContent = data.name;
            document.getElementById('modalCategory').textContent = data.category;
            document.getElementById('modalDemand').textContent = data.demand;
            document.getElementById('modalLevel').textContent = data.level;
            document.getElementById('modalProjects').textContent = data.projects;

            // Render tags
            const tagsContainer = document.getElementById('modalTags');
            tagsContainer.innerHTML = '';
            data.tags.forEach(t => {
                const tagEl = document.createElement('span');
                tagEl.className = 'modal-tag-item';
                tagEl.textContent = t;
                tagsContainer.appendChild(tagEl);
            });

            // Clone pill style for header badge
            const badgeWrap = document.getElementById('modalBadgeWrap');
            badgeWrap.className = 'modal-skill-badge ' + pill.classList[1]; // copy color class
            badgeWrap.innerHTML = pill.querySelector('.badge-icon').outerHTML + ' ' + data.name;

            // Open Modal
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Make demand cards interact with filter
    const demandCards = document.querySelectorAll('.demand-card');
    demandCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const heading = card.querySelector('h4').textContent;
            let filterTerm = '';
            if (heading.includes('Java')) filterTerm = 'java';
            else if (heading.includes('React')) filterTerm = 'react';
            else if (heading.includes('SQL')) filterTerm = 'data';
            else if (heading.includes('AI')) filterTerm = 'python';

            const searchInput = document.getElementById('skillSearchInput');
            if (searchInput && filterTerm) {
                searchInput.value = filterTerm;
                searchInput.dispatchEvent(new Event('input'));
                document.querySelector('.matrix-table-container').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// --- Live Search & Category Filtering ---
function initSearchAndFilters() {
    const searchInput = document.getElementById('skillSearchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillPills = document.querySelectorAll('.skill-pill');

    if (!searchInput && filterButtons.length === 0) return;

    let currentFilter = 'all';

    const updateFilter = () => {
        const query = searchInput ? (searchInput.value || '').toLowerCase().trim() : '';

        skillPills.forEach(pill => {
            const skillKey = pill.getAttribute('data-skill') || '';
            const skillName = (pill.getAttribute('data-name') || pill.textContent).toLowerCase();
            const category = pill.getAttribute('data-category') || '';
            const isHighDemand = pill.getAttribute('data-demand') === 'high';

            let matchesCategory = false;
            if (currentFilter === 'all') {
                matchesCategory = true;
            } else if (currentFilter === 'in-demand') {
                matchesCategory = isHighDemand;
            } else if (currentFilter === category) {
                matchesCategory = true;
            }

            let matchesSearch = true;
            if (query) {
                matchesSearch = skillName.includes(query) || skillKey.includes(query) || category.includes(query);
            }

            if (matchesCategory && matchesSearch) {
                pill.classList.remove('dimmed');
                if (query.length > 0 && skillName.includes(query)) {
                    pill.classList.add('highlighted');
                } else {
                    pill.classList.remove('highlighted');
                }
            } else {
                pill.classList.add('dimmed');
                pill.classList.remove('highlighted');
            }
        });

        // Filter category-cards in Cards View
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            if (currentFilter === 'all' || currentFilter === 'in-demand' || currentFilter === cardCat) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    };

    if (searchInput) {
        searchInput.addEventListener('input', updateFilter);
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter') || 'all';
            updateFilter();
        });
    });
}

// --- Cyber Decorative Switches ---
function initCyberSwitches() {
    const switches = document.querySelectorAll('.cyber-switch-widget');
    switches.forEach(sw => {
        sw.addEventListener('click', () => {
            sw.classList.toggle('active');
        });
    });
}

// --- View Mode Engine ---
// Responsive view switching is handled cleanly via CSS media queries:
// Desktop (> 768px): #tableView (Matrix Table) is visible, #cardsView is hidden.
// Mobile (<= 768px): #cardsView (Categorized Cards) is visible, #tableView is hidden.
function initViewToggle() {
    // Media queries in skills.css handle responsive view separation automatically and seamlessly
}
