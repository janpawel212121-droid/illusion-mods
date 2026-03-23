/* ============================================
   ILLUSION MODS - Main JavaScript
   ============================================ */

// ============================================
// 1. Data & Configuration
// ============================================

const modsData = {
    'illusion-shaders': {
        id: 'illusion-shaders',
        title: 'Illusion Shaders',
        version: 'v3.2.0',
        category: 'shaders',
        image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=800',
        description: 'Illusion Shaders to zaawansowany pakiet shaderów, który całkowicie odmieni wizualną stronę Twojego Minecrafta. Realistyczne oświetlenie globalne, dynamiczne cienie ray-traced, efekty atmosferyczne, volumetryczne mgły i niesamowite odbicia w wodzie. Wsparcie dla RTX i DLSS dla płynnej rozgrywki.',
        features: [
            'Realistyczne oświetlenie globalne (GI)',
            'Dynamiczne cienie ray-traced',
            'Volumetryczne chmury i mgły',
            'PBR materiały z refleksjami',
            'Realistyczna woda z odbiciami',
            'Efekty atmosferyczne (godrays, bloom)',
            'Wsparcie dla RTX i DLSS',
            'Konfigurowalny poprzez menu w grze'
        ],
        changelog: [
            'Dodano wsparcie dla DLSS 3.0',
            'Poprawiono wydajność o 25%',
            'Nowe efekty zachodu i wschodu słońca',
            'Naprawiono błąd z wodą w biomie pustynnym',
            'Ulepszone cienie w jaskiniach',
            'Dodano opcję motion blur'
        ],
        requirements: [
            { icon: 'fas fa-microchip', text: 'Minecraft 1.20.4+' },
            { icon: 'fas fa-puzzle-piece', text: 'Iris/OptiFine' },
            { icon: 'fas fa-memory', text: '8GB RAM' },
            { icon: 'fas fa-desktop', text: 'GTX 1060 / RX 580+' }
        ],
        downloads: 12456,
        rating: 4.9,
        size: '45 MB',
        versions: ['1.20.4', '1.20.1', '1.19.4', '1.18.2'],
        lastUpdate: '2 dni temu',
        downloadUrl: '#'
    },
    'illusion-dimensions': {
        id: 'illusion-dimensions',
        title: 'Illusion Dimensions',
        version: 'v2.5.1',
        category: 'dimensions',
        image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=800',
        description: '7 zupełnie nowych wymiarów do eksploracji! Każdy wymiar oferuje unikalne biomy, struktury, moby, bossy i przedmioty. Od kryształowych jaskiń przez mroczne pustkowia po niebiańskie wyspy - godziny nowej zabawy czekają!',
        features: [
            '7 unikalnych wymiarów',
            '35+ nowych biomów',
            '50+ nowych struktur do eksploracji',
            '7 potężnych bossów',
            '100+ nowych przedmiotów',
            'System questów i achievementów',
            'Lore i historia świata',
            'Multiplayer compatible'
        ],
        changelog: [
            'Nowy wymiar: Kryształowa Otchłań',
            'Dodano 2 nowych bossów',
            'Poprawiono generowanie struktur',
            'Nowe przedmioty z Wymiaru Cieni',
            'Optymalizacja wydajności',
            'Naprawiono konflikty z innymi modami'
        ],
        requirements: [
            { icon: 'fas fa-microchip', text: 'Minecraft 1.20.4+' },
            { icon: 'fas fa-puzzle-piece', text: 'Forge/Fabric' },
            { icon: 'fas fa-memory', text: '6GB RAM' },
            { icon: 'fas fa-hdd', text: '500MB miejsca' }
        ],
        downloads: 8234,
        rating: 4.8,
        size: '125 MB',
        versions: ['1.20.4', '1.20.1', '1.19.4'],
        lastUpdate: '5 dni temu',
        downloadUrl: '#'
    },
    'illusion-creatures': {
        id: 'illusion-creatures',
        title: 'Illusion Creatures',
        version: 'v4.1.0',
        category: 'mobs',
        image: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=800',
        description: 'Ponad 50 nowych stworzeń do Twojego świata! Smoki, feniksy, golemy, mityczne bestie i przyjazne zwierzaki. Zaawansowany system AI, możliwość oswajania i trenowania, unikalne zdolności każdego moba.',
        features: [
            '50+ nowych mobów',
            'Zaawansowany system AI',
            'Oswajanie i trenowanie',
            'Unikalne zdolności bojowe',
            'System lęgowy',
            'Naturalny spawn w odpowiednich biomach',
            'Konfigurowalny spawn rate',
            'Integracja z innymi modami'
        ],
        changelog: [
            'Dodano 5 nowych smoków',
            'Nowy system trenowania',
            'Poprawiono AI w walce',
            'Feniksy mogą teraz odradzać graczy',
            'Nowe tekstury w 32x',
            'Balans statystyk'
        ],
        requirements: [
            { icon: 'fas fa-microchip', text: 'Minecraft 1.20.4+' },
            { icon: 'fas fa-puzzle-piece', text: 'Forge/Fabric' },
            { icon: 'fas fa-memory', text: '4GB RAM' },
            { icon: 'fas fa-gamepad', text: 'GeckoLib' }
        ],
        downloads: 15789,
        rating: 4.7,
        size: '89 MB',
        versions: ['1.20.4', '1.20.1', '1.19.4', '1.18.2', '1.16.5'],
        lastUpdate: '1 tydzień temu',
        downloadUrl: '#'
    },
    'illusion-arsenal': {
        id: 'illusion-arsenal',
        title: 'Illusion Arsenal',
        version: 'v1.8.0',
        category: 'items',
        image: 'https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=800',
        description: 'Ponad 100 nowych broni i narzędzi! Magiczne miecze z unikalnymi efektami, łuki z elemental damage, zbroje z pasywnymi zdolnościami, narzędzia z specjalnymi umiejętnościami. System ulepszania i enchantów.',
                features: [
            '100+ nowych broni',
            '50+ zestawów zbroi',
            '30+ narzędzi specjalnych',
            'Unikalne efekty dla każdej broni',
            'System ulepszania i craftingu',
            'Nowe enchanty',
            'Kompatybilność z innymi modami',
            'Konfigurowalny balans'
        ],
        changelog: [
            'Dodano 15 nowych mieczy legendarnych',
            'Nowy system ulepszania broni',
            'Efekty wizualne dla enchantów',
            'Balans obrażeń',
            'Naprawiono duplikację przedmiotów',
            'Nowe recepty craftingowe'
        ],
        requirements: [
            { icon: 'fas fa-microchip', text: 'Minecraft 1.20.4+' },
            { icon: 'fas fa-puzzle-piece', text: 'Forge/Fabric' },
            { icon: 'fas fa-memory', text: '4GB RAM' },
            { icon: 'fas fa-cube', text: 'Curios API (opcjonalne)' }
        ],
        downloads: 9456,
        rating: 4.9,
        size: '67 MB',
        versions: ['1.20.4', '1.20.1', '1.19.4'],
        lastUpdate: '3 dni temu',
        downloadUrl: '#'
    },
    'illusion-magic': {
        id: 'illusion-magic',
        title: 'Illusion Magic',
        version: 'v2.0.0',
        category: 'mechanics',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800',
        description: 'Kompletny system magii dla Minecraft! Ponad 80 unikalnych zaklęć, drzewko umiejętności z 5 szkołami magii, system many i regeneracji, rytuały, alchemia i tworzenie eliksirów. Zostań potężnym magiem!',
        features: [
            '80+ unikalnych zaklęć',
            '5 szkół magii do opanowania',
            'Drzewko umiejętności',
            'System many i regeneracji',
            'Rytuały i kręgi magiczne',
            'Alchemia i eliksiry',
            'Magiczne przedmioty i artefakty',
            'PvP i PvE balanced'
        ],
        changelog: [
            'Kompletna przebudowa systemu v2.0',
            'Nowa szkoła magii: Nekromancja',
            '15 nowych zaklęć',
            'Przeprojektowane UI',
            'System poziomów magii',
            'Integracja z Illusion Arsenal'
        ],
        requirements: [
            { icon: 'fas fa-microchip', text: 'Minecraft 1.20.4+' },
            { icon: 'fas fa-puzzle-piece', text: 'Forge/Fabric' },
            { icon: 'fas fa-memory', text: '6GB RAM' },
            { icon: 'fas fa-book', text: 'Patchouli (wiki w grze)' }
        ],
        downloads: 18234,
        rating: 4.9,
        size: '112 MB',
        versions: ['1.20.4', '1.20.1'],
        lastUpdate: '1 dzień temu',
        downloadUrl: '#'
    },
    'illusion-rtx': {
        id: 'illusion-rtx',
        title: 'Illusion RTX',
        version: 'v1.5.0',
        category: 'shaders',
        image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800',
        description: 'Pełny ray tracing dla Minecraft Java Edition! Globalne oświetlenie w czasie rzeczywistym, realistyczne odbicia, cienie ray-traced i path tracing. Wymaga karty graficznej z serii RTX 20 lub nowszej.',
        features: [
            'Pełny path tracing',
            'Globalne oświetlenie RT',
            'Realistyczne odbicia',
            'Cienie ray-traced',
            'Wsparcie DLSS 2.0/3.0',
            'Refraction dla szkła i wody',
            'Emissive materiały',
            'Konfigurowalne ustawienia'
        ],
        changelog: [
            'Wsparcie dla DLSS 3.0',
            'Nowy system odbić',
            'Optymalizacja dla RTX 40 series',
            'Poprawione materiały PBR',
            'Nowe efekty caustics',
            'Zmniejszone wymagania VRAM'
        ],
        requirements: [
            { icon: 'fas fa-microchip', text: 'Minecraft 1.20.4+' },
            { icon: 'fas fa-puzzle-piece', text: 'Iris Shaders' },
            { icon: 'fas fa-memory', text: '16GB RAM' },
            { icon: 'fas fa-desktop', text: 'RTX 2060+ / RX 6700+' }
        ],
        downloads: 6789,
        rating: 4.8,
        size: '78 MB',
        versions: ['1.20.4', '1.20.1'],
        lastUpdate: '1 tydzień temu',
        downloadUrl: '#'
    }
};

// ============================================
// 2. DOM Elements
// ============================================

const elements = {
    // Preloader
    preloader: document.getElementById('preloader'),
    
    // Cursor
    cursor: document.getElementById('cursor'),
    cursorFollower: document.getElementById('cursorFollower'),
    
    // Header
    header: document.getElementById('header'),
    navMenu: document.getElementById('navMenu'),
    navToggle: document.getElementById('navToggle'),
    navLinks: document.querySelectorAll('.nav-link'),
    
    // Particles
    particles: document.getElementById('particles'),
    
    // Mods
    modsGrid: document.getElementById('modsGrid'),
    filterTabs: document.querySelectorAll('.filter-tab'),
    modSearch: document.getElementById('modSearch'),
    modSort: document.getElementById('modSort'),
    loadMoreBtn: document.getElementById('loadMoreBtn'),
    
    // FAQ
    faqItems: document.querySelectorAll('.faq-item'),
    
    // Gallery
    galleryBtns: document.querySelectorAll('.gallery-btn'),
    
    // Modals
    downloadModal: document.getElementById('downloadModal'),
    modModal: document.getElementById('modModal'),
    imageModal: document.getElementById('imageModal'),
    
    // Forms
    contactForm: document.getElementById('contactForm'),
    newsletterForm: document.getElementById('newsletterForm'),
    
    // Toast
    toastContainer: document.getElementById('toastContainer'),
    
    // Stats
    statNumbers: document.querySelectorAll('.stat-number'),
    
    // Favorite buttons
    favoriteBtns: document.querySelectorAll('.btn-favorite')
};

// ============================================
// 3. Utility Functions
// ============================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Format number with K/M suffix
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Get favorites from localStorage
function getFavorites() {
    return JSON.parse(localStorage.getItem('illusion-favorites')) || [];
}

// Save favorites to localStorage
function saveFavorites(favorites) {
    localStorage.setItem('illusion-favorites', JSON.stringify(favorites));
}

// ============================================
// 4. Preloader
// ============================================

function initPreloader() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            elements.preloader.classList.add('hidden');
            document.body.style.overflow = '';
            initAOS();
        }, 1500);
    });
}

// ============================================
// 5. Custom Cursor
// ============================================

function initCursor() {
    if (!elements.cursor || !elements.cursorFollower) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        // Cursor follows mouse directly
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        elements.cursor.style.left = cursorX + 'px';
        elements.cursor.style.top = cursorY + 'px';
        
        // Follower follows with delay
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        elements.cursorFollower.style.left = followerX + 'px';
        elements.cursorFollower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .mod-card, input, textarea, select');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            elements.cursorFollower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            elements.cursorFollower.classList.remove('hover');
        });
    });
}

// ============================================
// 6. Particles
// ============================================

function initParticles() {
    if (!elements.particles) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particle.style.opacity = 0.1 + Math.random() * 0.3;
        particle.style.width = (2 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;
        elements.particles.appendChild(particle);
    }
}

// ============================================
// 7. Header & Navigation
// ============================================

function initHeader() {
    // Scroll effect
    const handleScroll = throttle(() => {
        if (window.scrollY > 50) {
            elements.header.classList.add('scrolled');
        } else {
            elements.header.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    }, 100);
    
    window.addEventListener('scroll', handleScroll);
    
    // Mobile menu toggle
    elements.navToggle.addEventListener('click', () => {
        elements.navToggle.classList.toggle('active');
        elements.navMenu.classList.toggle('active');
        document.body.style.overflow = elements.navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu on link click
    elements.navLinks.forEach(link => {
        link.addEventListener('click', () => {
            elements.navToggle.classList.remove('active');
            elements.navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        
        if (scrollPos >= top && scrollPos < top + height) {
            elements.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============================================
// 8. Mods Filtering & Sorting
// ============================================

function initModsFilter() {
    // Filter tabs
    elements.filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            elements.filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            filterMods();
        });
    });
    
    // Search
    if (elements.modSearch) {
        elements.modSearch.addEventListener('input', debounce(filterMods, 300));
    }
    
    // Sort
    if (elements.modSort) {
        elements.modSort.addEventListener('change', filterMods);
    }
}

function filterMods() {
    const activeFilter = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
    const searchTerm = elements.modSearch?.value.toLowerCase() || '';
    const sortBy = elements.modSort?.value || 'popular';
    
    const modCards = document.querySelectorAll('.mod-card');
    let visibleCards = [];
    
    modCards.forEach(card => {
        const category = card.dataset.category;
        const title = card.querySelector('.mod-title')?.textContent.toLowerCase() || '';
        const description = card.querySelector('.mod-description')?.textContent.toLowerCase() || '';
        
        const matchesFilter = activeFilter === 'all' || category === activeFilter;
        const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
        
        if (matchesFilter && matchesSearch) {
            card.style.display = 'block';
            visibleCards.push(card);
        } else {
            card.style.display = 'none';
        }
    });
    
    // Sort visible cards
    sortMods(visibleCards, sortBy);
    
    // Animate visible cards
    visibleCards.forEach((card, index) => {
        card.style.animation = 'none';
        card.offsetHeight; // Trigger reflow
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
    });
}

function sortMods(cards, sortBy) {
    const grid = elements.modsGrid;
    
    cards.sort((a, b) => {
        switch (sortBy) {
            case 'newest':
                return 0; // Would need actual date data
            case 'name':
                const nameA = a.querySelector('.mod-title')?.textContent || '';
                const nameB = b.querySelector('.mod-title')?.textContent || '';
                return nameA.localeCompare(nameB);
            case 'downloads':
                const dlA = parseInt(a.querySelector('.meta-item span')?.textContent.replace(/,/g, '') || 0);
                const dlB = parseInt(b.querySelector('.meta-item span')?.textContent.replace(/,/g, '') || 0);
                return dlB - dlA;
            default: // popular
                return 0;
        }
    });
    
    cards.forEach(card => grid.appendChild(card));
}

// ============================================
// 9. FAQ Accordion
// ============================================

function initFAQ() {
    elements.faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            elements.faqItems.forEach(i => i.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ============================================
// 10. Gallery Lightbox
// ============================================

function initGallery() {
    elements.galleryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const imageUrl = btn.dataset.image;
            openImageModal(imageUrl);
        });
    });
}

function openImageModal(imageUrl) {
    const modal = elements.imageModal;
    const img = document.getElementById('modalImage');
    
    img.src = imageUrl;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    elements.imageModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// 11. Download Modal
// ============================================

let currentDownloadMod = null;
let selectedVersion = null;
let selectedLoader = 'forge';

function openDownloadModal(modId) {
    const mod = modsData[modId];
    if (!mod) return;
    
    currentDownloadMod = mod;
    selectedVersion = mod.versions[0];
    
    // Update modal content
    document.getElementById('downloadModTitle').textContent = mod.title;
    document.getElementById('downloadModVersion').textContent = mod.version;
    document.getElementById('downloadSize').textContent = mod.size;
    document.getElementById('downloadCount').textContent = formatNumber(mod.downloads) + ' pobrań';
    document.getElementById('downloadDate').textContent = 'Aktualizacja: ' + mod.lastUpdate;
    
    // Generate version grid
    const versionGrid = document.getElementById('versionGrid');
    versionGrid.innerHTML = mod.versions.map((version, index) => `
        <button class="version-option ${index === 0 ? 'active' : ''}" data-version="${version}">
            ${version}
        </button>
    `).join('');
    
    // Add click handlers to version options
    versionGrid.querySelectorAll('.version-option').forEach(option => {
        option.addEventListener('click', () => {
            versionGrid.querySelectorAll('.version-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            selectedVersion = option.dataset.version;
        });
    });
    
    // Reset loader selection
    document.querySelectorAll('.loader-option').forEach(option => {
        option.classList.toggle('active', option.dataset.loader === 'forge');
        option.addEventListener('click', () => {
            document.querySelectorAll('.loader-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            selectedLoader = option.dataset.loader;
        });
    });
    
    // Reset progress
    document.getElementById('downloadProgress').classList.remove('active');
    document.getElementById('downloadBtn').classList.remove('downloading');
    document.getElementById('downloadBtn').innerHTML = '<i class="fas fa-download"></i><span>Pobierz teraz</span>';
    
    // Show modal
    elements.downloadModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDownloadModal() {
    elements.downloadModal.classList.remove('active');
    document.body.style.overflow = '';
    currentDownloadMod = null;
}

function startDownload() {
    if (!currentDownloadMod) return;
    
    const btn = document.getElementById('downloadBtn');
    const progress = document.getElementById('downloadProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    btn.classList.add('downloading');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Pobieranie...</span>';
    progress.classList.add('active');
    
    let currentProgress = 0;
    const interval = setInterval(() => {
        currentProgress += Math.random() * 15;
        if (currentProgress >= 100) {
            currentProgress = 100;
            clearInterval(interval);
            
            progressFill.style.width = '100%';
            progressText.textContent = 'Pobieranie zakończone!';
            btn.innerHTML = '<i class="fas fa-check"></i><span>Pobrano!</span>';
            
            // Show success toast
            showToast('success', 'Sukces!', `${currentDownloadMod.title} został pobrany pomyślnie.`);
            
            // Increment download count (in real app this would be server-side)
            const downloadCountEl = document.querySelector(`[data-mod="${currentDownloadMod.id}"] .meta-item span`);
            if (downloadCountEl) {
                const currentCount = parseInt(downloadCountEl.textContent.replace(/,/g, ''));
                downloadCountEl.textContent = (currentCount + 1).toLocaleString();
            }
            
            // Close modal after delay
            setTimeout(() => {
                closeDownloadModal();
            }, 2000);
            
            // Trigger actual download (in real app)
            // window.location.href = currentDownloadMod.downloadUrl;
        } else {
            progressFill.style.width = currentProgress + '%';
            progressText.textContent = `Pobieranie... ${Math.round(currentProgress)}%`;
        }
    }, 100);
}

// ============================================
// 12. Mod Info Modal
// ============================================

function openModModal(modId) {
    const mod = modsData[modId];
    if (!mod) return;
    
    // Update modal content
    document.getElementById('modInfoImage').src = mod.image;
    document.getElementById('modInfoTitle').textContent = mod.title;
    document.getElementById('modInfoRating').textContent = mod.rating;
    document.getElementById('modInfoVersion').innerHTML = `<i class="fas fa-code-branch"></i> ${mod.version}`;
    document.getElementById('modInfoDescription').textContent = mod.description;
    
    // Features
    const featuresList = document.getElementById('modInfoFeatures');
    featuresList.innerHTML = mod.features.map(feature => `<li>${feature}</li>`).join('');
    
    // Changelog
    const changelogList = document.getElementById('modInfoChangelog');
    changelogList.innerHTML = mod.changelog.map(item => `<li>${item}</li>`).join('');
    
    // Requirements
    const requirementsGrid = document.getElementById('modInfoRequirements');
    requirementsGrid.innerHTML = mod.requirements.map(req => `
        <div class="requirement-item">
            <i class="${req.icon}"></i>
            <span>${req.text}</span>
        </div>
    `).join('');
    
    // Download button
    document.getElementById('modInfoDownloadBtn').onclick = () => {
        closeModModal();
        setTimeout(() => openDownloadModal(modId), 300);
    };
    
    // Show modal
    elements.modModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModModal() {
    elements.modModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// 13. Toast Notifications
// ============================================

function showToast(type, title, message, duration = 5000) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-times-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="${icons[type]}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        removeToast(toast);
    });
    
    // Auto remove
    setTimeout(() => {
        removeToast(toast);
    }, duration);
}

function removeToast(toast) {
    toast.classList.add('removing');
    setTimeout(() => {
        toast.remove();
    }, 300);
}

// ============================================
// 14. Favorites System
// ============================================

function initFavorites() {
    const favorites = getFavorites();
    
    elements.favoriteBtns.forEach(btn => {
        const modId = btn.dataset.mod;
        
        // Set initial state
        if (favorites.includes(modId)) {
            btn.classList.add('active');
            btn.querySelector('i').classList.replace('far', 'fas');
        }
        
        btn.addEventListener('click', () => {
            toggleFavorite(btn, modId);
        });
    });
}

function toggleFavorite(btn, modId) {
    let favorites = getFavorites();
    const icon = btn.querySelector('i');
    
    if (favorites.includes(modId)) {
        favorites = favorites.filter(id => id !== modId);
        btn.classList.remove('active');
        icon.classList.replace('fas', 'far');
        showToast('info', 'Usunięto z ulubionych', 'Mod został usunięty z listy ulubionych.');
    } else {
        favorites.push(modId);
        btn.classList.add('active');
        icon.classList.replace('far', 'fas');
        showToast('success', 'Dodano do ulubionych', 'Mod został dodany do listy ulubionych!');
    }
    
    saveFavorites(favorites);
}

// ============================================
// 15. Stats Counter Animation
// ============================================

function initStatsCounter() {
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elements.statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

function animateCounter(element) {
    const target = parseFloat(element.dataset.count);
    const isDecimal = element.dataset.decimal === 'true';
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = target / steps;
    
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (isDecimal) {
            element.textContent = current.toFixed(1);
        } else if (current >= 1000) {
            element.textContent = formatNumber(Math.round(current));
        } else {
            element.textContent = Math.round(current);
        }
    }, stepDuration);
}

// ============================================
// 16. Form Handling
// ============================================

function initForms() {
    // Contact form
    if (elements.contactForm) {
        elements.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleContactForm();
        });
    }
    
    // Newsletter form
    if (elements.newsletterForm) {
        elements.newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleNewsletterForm();
        });
    }
}

function handleContactForm() {
    const form = elements.contactForm;
    const formData = new FormData(form);
    
    // Simulate sending
    const btn = form.querySelector('button[type="submit"]');
    const originalContent = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Wysyłanie...</span>';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.disabled = false;
        form.reset();
        
        showToast('success', 'Wiadomość wysłana!', 'Dziękujemy za kontakt. Odpowiemy najszybciej jak to możliwe.');
    }, 1500);
}

function handleNewsletterForm() {
    const form = elements.newsletterForm;
    const email = form.querySelector('input[type="email"]').value;
    
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i>';
        form.reset();
        
        showToast('success', 'Zapisano!', 'Zostałeś zapisany do newslettera.');
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
            btn.disabled = false;
        }, 2000);
    }, 1000);
}

// ============================================
// 17. AOS (Animate on Scroll)
// ============================================

function initAOS() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.aosDelay || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('[data-aos]').forEach(element => {
        observer.observe(element);
    });
}

// ============================================
// 18. Modal Backdrop Clicks
// ============================================

function initModalBackdrops() {
    // Download modal
    elements.downloadModal?.querySelector('.modal-backdrop')?.addEventListener('click', closeDownloadModal);
    
    // Mod modal
    elements.modModal?.querySelector('.modal-backdrop')?.addEventListener('click', closeModModal);
    
    // Image modal
    elements.imageModal?.querySelector('.modal-backdrop')?.addEventListener('click', closeImageModal);
    elements.imageModal?.addEventListener('click', (e) => {
        if (e.target === elements.imageModal) {
            closeImageModal();
        }
    });
    
    // ESC key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDownloadModal();
            closeModModal();
            closeImageModal();
        }
    });
}

// ============================================
// 19. Preview Buttons
// ============================================

function initPreviewButtons() {
    document.querySelectorAll('.mod-preview-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const modId = btn.dataset.mod;
            const mod = modsData[modId];
            if (mod) {
                openImageModal(mod.image);
            }
        });
    });
}

// ============================================
// 20. Load More Functionality
// ============================================

function initLoadMore() {
    if (!elements.loadMoreBtn) return;
    
    elements.loadMoreBtn.addEventListener('click', () => {
        const btn = elements.loadMoreBtn;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Ładowanie...</span>';
        btn.disabled = true;
        
        setTimeout(() => {
            // In real app, this would load more mods from server
            showToast('info', 'To wszystko!', 'Wyświetlono wszystkie dostępne mody.');
            btn.innerHTML = '<i class="fas fa-check"></i><span>Załadowano wszystkie</span>';
            btn.disabled = true;
        }, 1000);
    });
}

// ============================================
// 21. Initialize Everything
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initCursor();
    initParticles();
    initHeader();
    initModsFilter();
    initFAQ();
    initGallery();
    initFavorites();
    initStatsCounter();
    initForms();
    initModalBackdrops();
    initPreviewButtons();
    initLoadMore();
});

// Make functions globally available for onclick handlers
window.openDownloadModal = openDownloadModal;
window.closeDownloadModal = closeDownloadModal;
window.startDownload = startDownload;
window.openModModal = openModModal;
window.closeModModal = closeModModal;
window.closeImageModal = closeImageModal;
window.showToast = showToast;