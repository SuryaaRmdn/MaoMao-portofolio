import { Head } from '@inertiajs/react';
import { useEffect, useState, type CSSProperties } from 'react';
import './welcome.css';

type Section = 'home' | 'about' | 'works' | 'skills' | 'experience' | 'contact';
type Language = 'ID' | 'EN';

const sections: Section[] = ['home', 'about', 'works', 'skills', 'experience', 'contact'];

const content = {
    ID: {
        nav: ['Beranda', 'Tentang', 'Proyek', 'Keahlian', 'Pengalaman', 'Kontak'],
        homeLabel: 'PORTOFOLIO DEVELOPER',
        homeTitle: 'Membangun ide menjadi pengalaman digital.',
        homeDescription: 'Saya seorang web developer yang berfokus pada pengembangan website modern, fungsional, dan responsif.',
        explore: 'Jelajahi karya',
        contact: 'Hubungi saya',
        aboutTitle: 'Tentang Saya',
        aboutText: 'Saya adalah developer yang tertarik pada pengembangan web dan Internet of Things (IoT). Saya memiliki pengalaman PKL di Telkom Akses dan magang di GMT (Grage Media Teknologi), Cirebon. Saya juga mengembangkan berbagai aplikasi web dan proyek otomatisasi menggunakan Laravel, Arduino, ESP32, dan ESP8266.',
        skillsTitle: 'Keahlian',
        skillsText: 'Teknologi dan perangkat yang saya gunakan untuk pengembangan web, pemrograman, IoT, database, dan aplikasi perkantoran.',
        worksTitle: 'Proyek Pilihan',
        worksText: 'Beberapa proyek yang pernah saya bangun.',
        experienceTitle: 'Pengalaman',
        experienceText: 'Perjalanan pengalaman praktik kerja, magang, dan pengembangan proyek teknologi secara mandiri.',
        experienceItem: 'Independent Web & IoT Developer',
        experienceDesc: 'Mengembangkan aplikasi web dan proyek IoT secara mandiri menggunakan Laravel, PHP, JavaScript, C++, Arduino, ESP32, dan ESP8266.',
        contactTitle: 'Mari Terhubung',
        contactText: 'Punya ide atau ingin bekerja sama? Saya terbuka untuk berdiskusi.',
        contactMenu: 'Pilih cara untuk terhubung',
        footer: 'Dibuat dengan semangat dan kreativitas.',
        projects: ['Sistem perpustakaan digital', 'Aplikasi pencatatan usaha', 'Marketplace digital', 'Sistem pemesanan restoran'],
        categories: ['Education', 'Business', 'Marketplace', 'Food & Beverage'],
        contactItems: ['Email', 'WhatsApp', 'Telepon', 'Instagram', 'GitHub'],
        contactHint: 'Atur detail kontak pada CONTACT_LINKS di welcome.tsx.',
    },
    EN: {
        nav: ['Home', 'About', 'Works', 'Skills', 'Experience', 'Contact'],
        homeLabel: 'DEVELOPER PORTFOLIO',
        homeTitle: 'Turning ideas into digital experiences.',
        homeDescription: 'I am a web developer focused on creating modern, functional, and responsive websites.',
        explore: 'Explore works',
        contact: 'Contact me',
        aboutTitle: 'About Me',
        aboutText: 'I am a developer interested in web development and Internet of Things (IoT). I have practical work experience at Telkom Akses and an internship at GMT (Grage Media Teknologi), Cirebon. I also develop web applications and automation projects using Laravel, Arduino, ESP32, and ESP8266.',
        skillsTitle: 'Skills',
        skillsText: 'Technologies and tools I use for web development, programming, IoT, databases, and office applications.',
        worksTitle: 'Selected Works',
        worksText: 'Some projects I have built.',
        experienceTitle: 'Experience',
        experienceText: 'My journey through practical work experience, internships, and independent technology projects.',
        experienceItem: 'Independent Web & IoT Developer',
        experienceDesc: 'Developing web applications and IoT projects using Laravel, PHP, JavaScript, C++, Arduino, ESP32, and ESP8266.',
        contactTitle: "Let's Connect",
        contactText: 'Have an idea or want to collaborate? I am open to discussion.',
        contactMenu: 'Choose how to connect',
        footer: 'Made with passion and creativity.',
        projects: ['Digital library system', 'Business bookkeeping app', 'Digital marketplace', 'Restaurant ordering system'],
        categories: ['Education', 'Business', 'Marketplace', 'Food & Beverage'],
        contactItems: ['Email', 'WhatsApp', 'Phone', 'Instagram', 'GitHub'],
        contactHint: 'Add your contact details in CONTACT_LINKS in welcome.tsx.',
    },
};

const projects: { name: string; symbol: string; number: string; descriptionID: string; descriptionEN: string; stack: string[]; images: string[]; demoUrl: string }[] = [
    {
        name: 'Aksara Pustaka', symbol: '書', number: '01',
        descriptionID: 'Sistem perpustakaan digital untuk mengelola koleksi buku, peminjaman, pengembalian, dan aktivitas perpustakaan.',
        descriptionEN: 'A digital library system for managing book collections, borrowing, returns, and library activities.',
        stack: ['Laravel', 'PHP', 'MariaDB', 'JavaScript'],
        images: ['/images/projects/aksara-pustaka/1.jpg', '/images/projects/aksara-pustaka/2.jpg', '/images/projects/aksara-pustaka/3.jpg'],
        demoUrl: 'http://127.0.0.1:8001',
    },
    {
        name: 'DagangKu', symbol: '商', number: '02',
        descriptionID: 'Aplikasi pencatatan usaha untuk membantu mengelola produk, modal, pembelian, penjualan, pengeluaran, dan laporan usaha.',
        descriptionEN: 'A business bookkeeping app to manage products, capital, purchases, sales, expenses, and business reports.',
        stack: ['Laravel', 'PHP', 'MariaDB', 'JavaScript'],
        images: ['/images/projects/dagangku/1.jpg', '/images/projects/dagangku/2.jpg', '/images/projects/dagangku/3.jpg'],
        demoUrl: 'http://127.0.0.1:8003',
    },
    {
        name: 'MarketHub', symbol: '市', number: '03',
        descriptionID: 'Konsep marketplace digital dengan fitur toko, produk, keranjang, pesanan, dan pengelolaan penjual.',
        descriptionEN: 'A digital marketplace concept with shops, products, cart, orders, and seller management.',
        stack: ['Laravel', 'PHP', 'MariaDB', 'JavaScript'],
        images: ['/images/projects/markethub/1.jpg', '/images/projects/markethub/2.jpg', '/images/projects/markethub/3.jpg'],
        demoUrl: 'http://127.0.0.1:8004',
    },
    {
        name: 'FoodOrder', symbol: '食', number: '04',
        descriptionID: 'Website pemesanan restoran yang memungkinkan pelanggan melihat menu, memasukkan nomor meja, dan melakukan checkout.',
        descriptionEN: 'A restaurant ordering website where customers can browse menus, enter a table number, and check out.',
        stack: ['Laravel', 'PHP', 'MariaDB', 'Blade', 'CSS'],
        images: ['/images/projects/foodorder/1.jpg', '/images/projects/foodorder/2.jpg', '/images/projects/foodorder/3.jpg'],
        demoUrl: 'http://127.0.0.1:8002',
    },
];

const skillGroups = [
    {
        categoryID: 'Web Development',
        categoryEN: 'Web Development',
        items: [
            { name: 'HTML5', logo: 'https://cdn.simpleicons.org/html5/E34F26' },
            { name: 'CSS3', logo: 'https://cdn.simpleicons.org/css/1572B6' },
            { name: 'JavaScript', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
            { name: 'PHP', logo: 'https://cdn.simpleicons.org/php/777BB4' },
            { name: 'Laravel', logo: 'https://cdn.simpleicons.org/laravel/FF2D20' },
            { name: 'Tailwind CSS', logo: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
        ],
    },
    {
        categoryID: 'IoT & Pemrograman',
        categoryEN: 'IoT & Programming',
        items: [
            { name: 'C++', logo: 'https://cdn.simpleicons.org/cplusplus/00599C' },
            { name: 'Arduino', logo: 'https://cdn.simpleicons.org/arduino/00979D' },
            { name: 'ESP32', logo: 'https://cdn.simpleicons.org/espressif/E7352C' },
            { name: 'ESP8266', logo: 'https://cdn.simpleicons.org/espressif/E7352C' },
            { name: 'Internet of Things', logo: 'https://cdn.simpleicons.org/homeassistant/18BCF2' },
        ],
    },
    {
        categoryID: 'Database',
        categoryEN: 'Database',
        items: [
            { name: 'MariaDB', logo: 'https://cdn.simpleicons.org/mariadb/003545' },
            { name: 'MySQL', logo: 'https://cdn.simpleicons.org/mysql/4479A1' },
        ],
    },
    {
        categoryID: 'Aplikasi Perkantoran',
        categoryEN: 'Office Applications',
        items: [
            { name: 'Microsoft Word', logo: 'https://cdn.simpleicons.org/microsoftword/2B579A' },
            { name: 'Microsoft Excel', logo: 'https://cdn.simpleicons.org/microsoftexcel/217346' },
            { name: 'Microsoft PowerPoint', logo: 'https://cdn.simpleicons.org/microsoftpowerpoint/B7472A' },
        ],
    },
];

const iotProjects = [
    {
        nameID: 'Sistem Absensi Otomatis',
        nameEN: 'Automatic Attendance System',
        descriptionID: 'Sistem pencatatan kehadiran otomatis berbasis mikrokontroler dan sensor.',
        descriptionEN: 'An automated attendance recording system based on microcontrollers and sensors.',
        technology: 'Arduino · ESP32 · ESP8266 · C++',
        symbol: '▦',
    },
    {
        nameID: 'Tempat Sampah Otomatis',
        nameEN: 'Automatic Trash Bin',
        descriptionID: 'Tempat sampah dengan mekanisme buka dan tutup otomatis menggunakan sensor.',
        descriptionEN: 'An automatic trash bin with sensor-based opening and closing functionality.',
        technology: 'Arduino · ESP32 · C++',
        symbol: '♻',
    },
    {
        nameID: 'Gerbang Otomatis',
        nameEN: 'Automatic Gate',
        descriptionID: 'Sistem gerbang otomatis menggunakan mikrokontroler dan komponen penggerak.',
        descriptionEN: 'An automated gate system using a microcontroller and actuator components.',
        technology: 'Arduino · ESP8266 · ESP32 · C++',
        symbol: '⌂',
    },
];

const CONTACT_LINKS = {
    email: '',
    whatsapp: '',
    phone: '',
    instagram: '',
    github: '',
};

const videos = {
    desktop: '/videos/home-landscape.mp4',
    mobile: '/videos/home-portrait.mp4',
};

export default function Welcome() {
    const [activeSection, setActiveSection] = useState<Section>('home');
    const [language, setLanguage] = useState<Language>('ID');
    const [menuOpen, setMenuOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);
    const [videoError, setVideoError] = useState(false);
    const [selectedProject, setSelectedProject] = useState<number | null>(null);
    const [currentProjectImage, setCurrentProjectImage] = useState(0);

    const t = content[language];
    const selectedProjectData = selectedProject === null ? null : projects[selectedProject];

    useEffect(() => {
        if (selectedProject === null) return;
        setCurrentProjectImage(0);

        function handleEscape(event: KeyboardEvent) {
            if (event.key === 'Escape') setSelectedProject(null);
        }

        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [selectedProject]);

    function navigate(section: Section) {
        setActiveSection(section);
        setMenuOpen(false);
        setContactOpen(false);
    }

    const contactLinks = [
        { label: t.contactItems[0], icon: '✉', href: CONTACT_LINKS.email },
        { label: t.contactItems[1], icon: '◉', href: CONTACT_LINKS.whatsapp },
        { label: t.contactItems[2], icon: '☎', href: CONTACT_LINKS.phone },
        { label: t.contactItems[3], icon: '◎', href: CONTACT_LINKS.instagram },
        { label: t.contactItems[4], icon: '⌘', href: CONTACT_LINKS.github },
    ];

    const decorations = ['✿', '❀', '✧', '❋', '✦', '❃', '·', '✽'];

    return (
        <>
            <Head title="MOONLIGHT JADE | Portfolio" />

            <main className={`portfolio section-${activeSection}`}>
                <div className="video-background" aria-hidden="true">
                    {!videoError && (
                        <>
                            <video className="background-video desktop-video" autoPlay muted loop playsInline preload="auto" onError={() => setVideoError(true)}>
                                <source src={videos.desktop} type="video/mp4" />
                            </video>
                            <video className="background-video mobile-video" autoPlay muted loop playsInline preload="auto" onError={() => setVideoError(true)}>
                                <source src={videos.mobile} type="video/mp4" />
                            </video>
                        </>
                    )}
                    <div className="video-fallback" />
                    <div className="video-overlay" />
                    <div className="ambient-glow" />
                    <div className="film-grain" />
                </div>

                <div className="nature-decorations" aria-hidden="true">
                    <div className="jade-vine vine-one">❧</div>
                    <div className="jade-vine vine-two">❧</div>
                    <div className="jade-vine vine-three">❧</div>
                    {decorations.map((item, index) => (
                        <span
                            className={`floating-petal petal-${index + 1}`}
                            key={index}
                        >
                            {item}
                        </span>
                    ))}
                    <span className="shooting-star star-one" />
                    <span className="shooting-star star-two" />
                    <span className="shooting-star star-three" />
                </div>

                <header className="portfolio-nav">
                    <button className="brand" onClick={() => navigate('home')} aria-label="Go to home">
                        <span className="brand-symbol">✦</span>
                        <span>MOONLIGHT JADE<span className="brand-dot">.</span></span>
                    </button>

                    <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
                        {sections.map((section, index) => (
                            <button
                                key={section}
                                className={activeSection === section ? 'active' : ''}
                                onClick={() => navigate(section)}
                                aria-current={activeSection === section ? 'page' : undefined}
                            >
                                {t.nav[index]}
                            </button>
                        ))}
                    </nav>

                    <div className="nav-right">
                        <div className="language-switch" aria-label="Choose language">
                            <button className={language === 'ID' ? 'selected' : ''} onClick={() => setLanguage('ID')}>ID</button>
                            <span>/</span>
                            <button className={language === 'EN' ? 'selected' : ''} onClick={() => setLanguage('EN')}>EN</button>
                        </div>
                        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
                            <span />
                            <span />
                        </button>
                    </div>
                </header>

                <div className="slide-stage">
                    {activeSection === 'home' && (
                        <section className="slide hero-content" key="home">
                            <div className="hero-orbit" aria-hidden="true"><span>✧</span></div>
                            <div className="hero-petal-trail" aria-hidden="true">
                                <i>✿</i><i>✧</i><i>❀</i><i>✽</i>
                            </div>

                            <div className="hero-character-wrap" aria-hidden="true">
                                <div className="character-halo" />
                                <div className="character-light" />
                                <img className="hero-character" src="/images/mao-mao-portfolio.png" alt="" />
                                <span className="character-caption">JADE · MOONLIGHT · BLOOM</span>
                            </div>

                            <p className="eyebrow reveal-item">{t.homeLabel}</p>
                            <h1 className="reveal-item delay-1">{t.homeTitle}</h1>
                            <p className="hero-description reveal-item delay-2">{t.homeDescription}</p>

                            <div className="hero-actions reveal-item delay-3">
                                <button className="button-primary" onClick={() => navigate('works')}>
                                    {t.explore} <span>↗</span>
                                </button>
                                <button className="button-secondary" onClick={() => navigate('contact')}>
                                    {t.contact}
                                </button>
                            </div>

                            <p className="hero-caption reveal-item delay-4">CREATIVE · DIGITAL · DEVELOPMENT</p>
                            <div className="hero-side-note" aria-hidden="true">EST. 2026 <span>✦</span> PORTFOLIO</div>
                        </section>
                    )}

                    {activeSection === 'about' && (
                        <section className="slide content-slide about-slide" key="about">
                            <div className="section-heading">
                                <p className="section-kicker reveal-item">01 — ABOUT</p>
                                <h1 className="reveal-item delay-1">{t.aboutTitle}</h1>
                            </div>

                            <div className="about-layout">
                                <div className="about-character reveal-item delay-2">
                                    <div className="about-character-halo" />
                                    <div className="about-character-frame">
                                        <img src="/images/mao-mao-about.png" alt="Mao Mao" />
                                    </div>
                                    <span className="about-character-caption">✦ MOONLIGHT COMPANION ✦</span>
                                    <span className="about-flower flower-one">✿</span>
                                    <span className="about-flower flower-two">❀</span>
                                    <span className="about-flower flower-three">✧</span>
                                    <span className="about-flower flower-four">❋</span>
                                </div>

                                <div className="glass-card about-card reveal-item delay-3">
                                    <span className="card-corner corner-tl" />
                                    <span className="card-corner corner-br" />
                                    <span className="card-ornament" aria-hidden="true">✿</span>
                                    <span className="about-card-label">A LITTLE INTRODUCTION</span>
                                    <p>{t.aboutText}</p>
                                    <div className="about-card-divider"><span>✦</span></div>
                                    <button className="text-link" onClick={() => navigate('skills')}>
                                        {t.skillsTitle} <span>↗</span>
                                    </button>
                                </div>

                                <div className="glass-card personal-info-card reveal-item delay-3">
                                    <span className="card-corner corner-tl" />
                                    <span className="card-corner corner-br" />
                                    <div className="personal-info-heading">
                                        <span>✧</span>
                                        <h3>{language === 'ID' ? 'Informasi Pribadi' : 'Personal Information'}</h3>
                                    </div>

                                    <div className="personal-info-grid">
                                        <div className="personal-info-item">
                                            <span>{language === 'ID' ? 'Nama' : 'Name'}</span>
                                            <strong>Andri Suryta Ramadhan</strong>
                                        </div>
                                        <div className="personal-info-item">
                                            <span>{language === 'ID' ? 'Profesi' : 'Profession'}</span>
                                            <strong>Web & IoT Developer</strong>
                                        </div>
                                        <div className="personal-info-item">
                                            <span>{language === 'ID' ? 'Fokus' : 'Focus'}</span>
                                            <strong>Web Development & IoT</strong>
                                        </div>
                                        <div className="personal-info-item">
                                            <span>{language === 'ID' ? 'Lokasi' : 'Location'}</span>
                                            <strong>Indonesia</strong>
                                        </div>
                                        <div className="personal-info-item">
                                            <span>{language === 'ID' ? 'Pendidikan' : 'Education'}</span>
                                            <strong>SMK Bina Cendekia</strong>
                                        </div>
                                        <div className="personal-info-item">
                                            <span>{language === 'ID' ? 'Status' : 'Status'}</span>
                                            <strong>{language === 'ID' ? 'Terus belajar & berkembang' : 'Learning & growing'}</strong>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass-card interests-card reveal-item delay-3">
                                    <span className="card-corner corner-tl" />
                                    <span className="card-corner corner-br" />

                                    <div className="personal-info-heading">
                                        <span>✧</span>
                                        <h3>{language === 'ID' ? 'Minat' : 'Interests'}</h3>
                                    </div>

                                    <div className="interests-grid">
                                        <article className="interest-item">
                                            <span>🌐</span>
                                            <h4>Web Development</h4>
                                            <p>{language === 'ID' ? 'Membangun dan mengembangkan website.' : 'Building and developing websites.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>🤖</span>
                                            <h4>Internet of Things</h4>
                                            <p>{language === 'ID' ? 'Eksplorasi perangkat dan sistem IoT.' : 'Exploring IoT devices and systems.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>💻</span>
                                            <h4>Programming</h4>
                                            <p>{language === 'ID' ? 'Belajar logika dan pemrograman.' : 'Learning logic and programming.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>⚙️</span>
                                            <h4>Technology</h4>
                                            <p>{language === 'ID' ? 'Mengikuti perkembangan teknologi.' : 'Exploring technology developments.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>🚀</span>
                                            <h4>Building Projects</h4>
                                            <p>{language === 'ID' ? 'Membuat proyek dan eksperimen mandiri.' : 'Creating personal projects and experiments.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>📚</span>
                                            <h4>Continuous Learning</h4>
                                            <p>{language === 'ID' ? 'Terus belajar dan mengembangkan kemampuan.' : 'Continuously learning and improving skills.'}</p>
                                        </article>
                                    </div>
                                </div>

                                <div className="glass-card hobbies-card reveal-item delay-4">
                                    <span className="card-corner corner-tl" />
                                    <span className="card-corner corner-br" />

                                    <div className="personal-info-heading">
                                        <span>✧</span>
                                        <h3>{language === 'ID' ? 'Hobi' : 'Hobbies'}</h3>
                                    </div>

                                    <div className="interests-grid">
                                        <article className="interest-item">
                                            <span>💻</span>
                                            <h4>Coding</h4>
                                            <p>{language === 'ID' ? 'Menulis kode dan mengembangkan aplikasi.' : 'Writing code and developing applications.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>🔍</span>
                                            <h4>Exploring & Learning</h4>
                                            <p>{language === 'ID' ? 'Mencari hal baru dan mempelajari berbagai hal.' : 'Discovering new things and learning something new.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>🎬</span>
                                            <h4>Anime, Movies & Series</h4>
                                            <p>{language === 'ID' ? 'Menikmati anime, film, dan serial.' : 'Enjoying anime, movies, and TV series.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>🎮</span>
                                            <h4>Gaming</h4>
                                            <p>{language === 'ID' ? 'Bermain game di waktu luang.' : 'Playing games in my free time.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>🏸</span>
                                            <h4>Badminton</h4>
                                            <p>{language === 'ID' ? 'Bermain bulu tangkis.' : 'Playing badminton.'}</p>
                                        </article>

                                        <article className="interest-item">
                                            <span>⚙️</span>
                                            <h4>DIY IoT Projects</h4>
                                            <p>{language === 'ID' ? 'Merakit dan membuat perangkat berbasis IoT.' : 'Building and assembling IoT-based devices.'}</p>
                                        </article>
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeSection === 'works' && (
                        <section className="slide content-slide works-slide" key="works">
                            <div className="section-heading">
                                <p className="section-kicker reveal-item">02 — PORTFOLIO</p>
                                <h1 className="reveal-item delay-1">{t.worksTitle}</h1>
                                <p className="section-description reveal-item delay-2">{t.worksText}</p>
                            </div>
                            <div className="projects-grid">
                                {projects.map((project, index) => (
                                    <article className="glass-card project-card" key={project.name} style={{ '--item-index': index } as CSSProperties}>
                                        <button className="project-open-button" onClick={() => setSelectedProject(index)} aria-label={`${language === 'ID' ? 'Lihat detail' : 'View details'} ${project.name}`}>
                                            <div className="project-visual">
                                                <span className="project-number">{project.number}</span>
                                                <span className="project-symbol">{project.symbol}</span>
                                                <span className="project-category">{t.categories[index]}</span>
                                                <span className="project-shine" />
                                            </div>
                                            <div className="project-info">
                                                <h3>{project.name}</h3>
                                                <p>{t.projects[index]}</p>
                                                <span className="project-index">PROJECT / {project.number}</span>
                                                <span className="project-detail-hint">{language === 'ID' ? 'LIHAT DETAIL' : 'VIEW DETAILS'} <b>↗</b></span>
                                            </div>
                                        </button>
                                    </article>
                                ))}
                            </div>
                        </section>
                    )}

                    {activeSection === 'skills' && (
                        <section className="slide content-slide skills-slide" key="skills">
                            <div className="section-heading">
                                <p className="section-kicker reveal-item">03 — EXPERTISE</p>
                                <h1 className="reveal-item delay-1">{t.skillsTitle}</h1>
                                <p className="section-description reveal-item delay-2">{t.skillsText}</p>
                            </div>
                            <div className="skill-groups">
                                {skillGroups.map((group) => (
                                    <div className="skill-group" key={group.categoryID}>
                                        <h2>{language === 'ID' ? group.categoryID : group.categoryEN}</h2>
                                        <div className="skills-grid">
                                            {group.items.map((skill, index) => (
                                                <div className="glass-card skill-card" key={skill.name} style={{ '--item-index': index } as CSSProperties}>
                                                    <img className="skill-logo" src={skill.logo} alt={`${skill.name} logo`} loading="lazy" />
                                                    <h3>{skill.name}</h3>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {activeSection === 'experience' && (
                        <section className="slide content-slide experience-slide" key="experience">
                            <div className="section-heading">
                                <p className="section-kicker reveal-item">04 — JOURNEY</p>
                                <h1 className="reveal-item delay-1">{t.experienceTitle}</h1>
                                <p className="section-description reveal-item delay-2">{t.experienceText}</p>
                            </div>
                            <div className="experience-timeline">
                                <article className="glass-card experience-card">
                                    <span className="experience-date">JULY — SEPTEMBER 2026</span>
                                    <div className="company-logo">TA</div>
                                    <h2>PKL — Telkom Akses</h2>
                                    <p>{language === 'ID'
                                        ? 'Pengalaman Praktik Kerja Lapangan di Telkom Akses dalam mengenal lingkungan kerja teknologi dan telekomunikasi.'
                                        : 'Practical work experience at Telkom Akses, learning about technology and telecommunications in a professional environment.'}</p>
                                    <div className="experience-tags">
                                        <span>PKL</span><span>Technology</span><span>Telecommunications</span>
                                    </div>
                                </article>

                                <article className="glass-card experience-card">
                                    <span className="experience-date">OCTOBER 2026 — FEBRUARY 2027</span>
                                    <div className="company-logo">GMT</div>
                                    <h2>Internship — GMT</h2>
                                    <p>{language === 'ID'
                                        ? 'Pengalaman magang di GMT (Grage Media Teknologi), Cirebon, untuk mengembangkan pengetahuan dan keterampilan di lingkungan kerja teknologi.'
                                        : 'Internship at GMT (Grage Media Teknologi), Cirebon, developing knowledge and skills in a technology work environment.'}</p>
                                    <div className="experience-tags">
                                        <span>Internship</span><span>Technology</span><span>Cirebon</span>
                                    </div>
                                </article>

                                <article className="glass-card experience-card">
                                    <span className="experience-date">INDEPENDENT PROJECTS</span>
                                    <div className="company-logo">DEV</div>
                                    <h2>Independent Web & IoT Developer</h2>
                                    <p>{language === 'ID'
                                        ? 'Membangun aplikasi web dan proyek IoT secara mandiri menggunakan Laravel, PHP, JavaScript, C++, Arduino, ESP32, dan ESP8266.'
                                        : 'Building independent web applications and IoT projects using Laravel, PHP, JavaScript, C++, Arduino, ESP32, and ESP8266.'}</p>
                                    <div className="experience-tags">
                                        <span>Laravel</span><span>Arduino</span><span>ESP32</span><span>ESP8266</span>
                                    </div>
                                </article>
                            </div>

                            <div className="iot-projects">
                                <h2>{language === 'ID' ? 'Proyek Internet of Things' : 'Internet of Things Projects'}</h2>
                                <div className="iot-projects-grid">
                                    {iotProjects.map((project) => (
                                        <article className="glass-card iot-project-card" key={project.nameID}>
                                            <span className="iot-project-symbol">{project.symbol}</span>
                                            <h3>{language === 'ID' ? project.nameID : project.nameEN}</h3>
                                            <p>{language === 'ID' ? project.descriptionID : project.descriptionEN}</p>
                                            <span className="iot-project-tech">{project.technology}</span>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}

                    {activeSection === 'contact' && (
                        <section className="slide contact-slide" key="contact">
                            <div className="contact-content">
                                <p className="section-kicker reveal-item">05 — CONTACT</p>
                                <h1 className="reveal-item delay-1">{t.contactTitle}</h1>
                                <p className="reveal-item delay-2">{t.contactText}</p>
                                <button className="button-primary contact-main-button reveal-item delay-3" onClick={() => setContactOpen(!contactOpen)} aria-expanded={contactOpen}>
                                    {t.contact} <span>{contactOpen ? '−' : '↗'}</span>
                                </button>
                            </div>
                        </section>
                    )}
                </div>

                {selectedProjectData && (
                    <div className="project-modal-backdrop" onClick={() => setSelectedProject(null)} role="presentation">
                        <section
                            className="project-detail-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-modal-title"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button className="project-modal-close" onClick={() => setSelectedProject(null)} aria-label={language === 'ID' ? 'Tutup detail proyek' : 'Close project details'}>×</button>
                            <div className="project-modal-art">
                                <span className="project-modal-number">PROJECT / {selectedProjectData.number}</span>
                                <span className="project-modal-symbol">{selectedProjectData.symbol}</span>
                                <span className="project-modal-caption">MOONLIGHT JADE · SELECTED WORK</span>
                            </div>
                            <div className="project-image-carousel">
                                <img
                                    src={selectedProjectData.images[currentProjectImage]}
                                    alt={`${selectedProjectData.name} screenshot ${currentProjectImage + 1}`}
                                    className="project-carousel-image"
                                />
                                <button
                                    className="project-carousel-arrow previous"
                                    onClick={() => setCurrentProjectImage((currentProjectImage - 1 + selectedProjectData.images.length) % selectedProjectData.images.length)}
                                    aria-label="Previous image"
                                >‹</button>
                                <button
                                    className="project-carousel-arrow next"
                                    onClick={() => setCurrentProjectImage((currentProjectImage + 1) % selectedProjectData.images.length)}
                                    aria-label="Next image"
                                >›</button>
                                <div className="project-carousel-indicators">
                                    {selectedProjectData.images.map((_, index) => (
                                        <button
                                            key={index}
                                            className={currentProjectImage === index ? 'active' : ''}
                                            onClick={() => setCurrentProjectImage(index)}
                                            aria-label={`Show image ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="project-modal-content">
                                <p className="section-kicker">{t.categories[selectedProject ?? 0]}</p>
                                <h2 id="project-modal-title">{selectedProjectData.name}</h2>
                                <p className="project-modal-description">
                                    {language === 'ID' ? selectedProjectData.descriptionID : selectedProjectData.descriptionEN}
                                </p>
                                <div className="project-modal-divider"><span>✦</span></div>
                                <p className="project-modal-stack-label">{language === 'ID' ? 'TEKNOLOGI' : 'TECH STACK'}</p>
                                <div className="project-modal-tags">
                                    {selectedProjectData.stack.map((technology) => <span key={technology}>{technology}</span>)}
                                </div>
                                <a
                                    className="project-demo-button"
                                    href={selectedProjectData.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {language === 'ID' ? 'Buka Live Demo' : 'Open Live Demo'}
                                    <span>↗</span>
                                </a>
                                <p className="project-modal-note">
                                    {language === 'ID' ? 'Gunakan tombol panah untuk melihat galeri gambar proyek.' : 'Use the arrow buttons to explore the project gallery.'}
                                </p>
                            </div>
                        </section>
                    </div>
                )}

                <div className={`contact-dropup ${contactOpen ? 'contact-dropup-open' : ''}`}>
                    <div className="contact-dropup-panel">
                        <p>{t.contactMenu}</p>
                        <div className="contact-option-list">
                            {contactLinks.map((item) => (
                                item.href ? (
                                    <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                                        <span>{item.icon}</span>{item.label}<b>↗</b>
                                    </a>
                                ) : (
                                    <span className="contact-option-disabled" key={item.label}>
                                        <span>{item.icon}</span>{item.label}<small>Belum diatur</small>
                                    </span>
                                )
                            ))}
                        </div>
                        <small className="contact-hint">{t.contactHint}</small>
                    </div>
                </div>

                <button className={`floating-contact ${contactOpen ? 'floating-contact-active' : ''}`} onClick={() => setContactOpen(!contactOpen)} aria-label="Toggle contact menu" aria-expanded={contactOpen}>
                    <span className="floating-contact-icon">
                        <img src="/images/mao-mao-icon.png" alt="" />
                        <i>✿</i>
                    </span>
                    <span>LET'S TALK</span>
                    <b>{contactOpen ? '−' : '↗'}</b>
                </button>

                <div className="side-decoration side-decoration-left" aria-hidden="true">
                    <span>✧</span><i /><span>✿</span><i /><span>❀</span>
                </div>
                <div className="side-decoration side-decoration-right" aria-hidden="true">
                    <span>❀</span><i /><span>✧</span><i /><span>✿</span>
                </div>

                <footer className="portfolio-footer">
                    <span>© 2026 MOONLIGHT JADE</span>
                    <span>{t.footer}</span>
                    <span>{String(sections.indexOf(activeSection) + 1).padStart(2, '0')} / 06</span>
                </footer>
            </main>
        </>
    );
}
