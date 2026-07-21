import { useState, useEffect, useRef } from 'react';
import { DodoPayments } from 'dodopayments-checkout';

/* ──────── Intersection observer hook ──────── */
        function useInView(threshold = 0.15) {
            const ref = useRef(null);
            const [isVisible, setVisible] = useState(false);
            useEffect(() => {
                const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
                if (ref.current) obs.observe(ref.current);
                return () => obs.disconnect();
            }, []);
            return [ref, isVisible];
        }

        /* ──────── Spark Background ──────── */
        function SparkBackground() {
            const sparks = Array.from({ length: 20 }).map((_, i) => ({
                id: i,
                size: Math.random() * 6 + 4,
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                delay: Math.random() * 5 + 's',
                duration: Math.random() * 4 + 3 + 's'
            }));

            return (
                <div className="sparks-container">
                    {sparks.map(s => (
                        <div key={s.id} className="spark" style={{
                            width: s.size + 'px',
                            height: s.size + 'px',
                            top: s.top,
                            left: s.left,
                            animationDelay: s.delay,
                            animationDuration: s.duration
                        }} />
                    ))}
                </div>
            );
        }

        /* ──────── Theme Toggle ──────── */
        function ThemeToggle({ theme, toggleTheme }) {
            return (
                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                >
                    {theme === 'light' ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="5" />
                            <line x1="12" y1="1" x2="12" y2="3" />
                            <line x1="12" y1="21" x2="12" y2="23" />
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                            <line x1="1" y1="12" x2="3" y2="12" />
                            <line x1="21" y1="12" x2="23" y2="12" />
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                        </svg>
                    )}
                </button>
            );
        }

        /* ──────── Navbar ──────── */
        function Navbar({ theme, toggleTheme }) {
            const [scrolled, setScrolled] = useState(false);
            const [menuOpen, setMenuOpen] = useState(false);

            useEffect(() => {
                const onScroll = () => setScrolled(window.scrollY > 20);
                window.addEventListener('scroll', onScroll);
                return () => window.removeEventListener('scroll', onScroll);
            }, []);

            const closeMenu = () => setMenuOpen(false);

            const handleBuy = (e) => {
                e.preventDefault();
                closeMenu();
                window.location.href = 'https://checkout.dodopayments.com/buy/pdt_0NeETib6cXJc2tqQAn92k?quantity=1&redirect_url=https://www.howtobuildsaas.com%2Fsuccess';
            };

            return (
                <>
                    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                        <div className="navbar-inner">
                            <a href="#home" className="navbar-brand">
                                The SaaS Secrets Nobody Tells You
                                <span className="navbar-author">by Umair Shaikh</span>
                            </a>
                            <div className="navbar-links">
                                <a href="#home">Home</a>
                                <a href="#about">About</a>
                                <a href="#contents">Contents</a>
                                <a href="#faq">FAQ</a>
                                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                                <a href="#buy" className="navbar-buy" onClick={handleBuy}>Buy Now</a>
                            </div>
                            {/* Mobile: theme toggle + hamburger side by side */}
                            <div className="navbar-mobile-right">
                                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                                <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                                    {menuOpen ? (
                                        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                                    ) : (
                                        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    </nav>

                    {/* Mobile menu drawer */}
                    <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                        <a href="#home" onClick={closeMenu}>Home</a>
                        <a href="#about" onClick={closeMenu}>About</a>
                        <a href="#contents" onClick={closeMenu}>Contents</a>
                        <a href="#faq" onClick={closeMenu}>FAQ</a>
                        <div className="mobile-actions">
                            <a href="#buy" className="navbar-buy" onClick={handleBuy}>Buy Now</a>
                        </div>
                    </div>
                </>
            );
        }

        /* ──────── Guarantee Box ──────── */
        function GuaranteeBox() {
            return (
                <div className="guarantee-box">
                    <div className="guarantee-icon">
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <div className="guarantee-text">
                        <strong>30-day money-back guarantee.</strong> If this book is not for you, just email me at <a href="mailto:umair@shaikhumair.com" className="guarantee-link">umair@shaikhumair.com</a> or reach me on X <a href="https://x.com/1umairshaikh" target="_blank" rel="noopener noreferrer" className="guarantee-link">@1umairshaikh</a> for a full refund.
                    </div>
                </div>
            );
        }

        /* ──────── Hero ──────── */
        function Hero({ theme }) {
            return (
                <section id="home" className="hero-section">
                    <div className="container" style={{ maxWidth: '1140px', position: 'relative', zIndex: 1 }}>
                        <div className="hero-grid" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4rem' }}>
                            {/* Text */}
                            <div className="hero-text" style={{ flex: 1 }}>
                                <p className="hero-eyebrow" style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '1rem' }}>
                                    A Guide For First-Time Founders
                                </p>
                                <h1 className="hero-title">
                                    The SaaS Secrets Nobody Tells You
                                </h1>
                                <p className="hero-subtitle">
                                    Avoid costly mistakes. Build SaaS that actually works. Stop guessing and hoping for the best — learn how real founders validate, position, and grow products customers need.
                                </p>

                                <div className="cta-row" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                                    <a
                                        href="https://checkout.dodopayments.com/buy/pdt_0NeETib6cXJc2tqQAn92k?quantity=1&redirect_url=https://www.howtobuildsaas.com%2Fsuccess"
                                        className="btn-primary"
                                    >
                                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                                        Get The Ebook
                                    </a>
                                    <a href="#contents" className="btn-text">See What's Inside ↓</a>
                                </div>

                                {/* Guarantee below hero CTA */}
                                <div style={{ maxWidth: '600px', margin: '2.5rem 0 0' }} className="hero-guarantee-wrap">
                                    <GuaranteeBox />
                                </div>
                            </div>

                            {/* Book cover */}
                            <div className="hero-book-wrap" style={{ flexShrink: 0 }}>
                                <div className="animate-float" style={{ position: 'relative', zIndex: 1 }}>
                                    <div className="price-badge">
                                        <span className="price-badge-title">Early Reader Price</span>
                                        <span className="price-badge-old">$19.99</span>
                                        <span className="price-badge-amount">$14.99</span>
                                    </div>
                                    <img
                                        src="/cover-hero.png"
                                        width="840"
                                        height="774"
                                        alt="The SaaS Secrets Nobody Tells You by Umair Shaikh"
                                        fetchPriority="high"
                                        decoding="async"
                                        style={{
                                            width: '420px',
                                            maxWidth: '100%',
                                            height: 'auto',
                                            borderRadius: '12px',
                                            boxShadow: theme === 'dark'
                                                ? '0 12px 40px rgba(0,0,0,0.5)'
                                                : '0 12px 40px rgba(0,0,0,0.1)'
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        /* ──────── Story / Problem section ──────── */
        function Story() {
            const [ref, isVisible] = useInView();
            return (
                <section id="about" ref={ref} style={{ padding: '4rem 0' }}>
                    <div className="container" style={{ maxWidth: '700px' }}>
                        <div className={isVisible ? 'anim' : ''} style={{ opacity: isVisible ? 1 : 0 }}>
                            <h2 style={{
                                fontSize: '1.85rem',
                                fontWeight: 800,
                                lineHeight: 1.3,
                                marginBottom: '1.5rem',
                                color: 'var(--dark)'
                            }}>
                                "I built a SaaS that didn't work."
                            </h2>

                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                Hi, I'm <strong style={{ color: 'var(--dark)' }}>Umair Shaikh</strong>. A while ago, I tried building my first SaaS. Like most first-time founders, I was excited and motivated. I watched videos, read threads, followed advice, and kept building. From the outside, it looked like progress.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                But something was off.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                Users tried the product but didn't stay. Growth never really started. Eventually I had to admit something uncomfortable: <strong style={{ color: 'var(--dark)' }}>I didn't actually understand why it wasn't working.</strong>
                            </p>

                            <h3 style={{
                                fontSize: '1.35rem',
                                fontWeight: 800,
                                marginTop: '2.5rem',
                                marginBottom: '1rem',
                                color: 'var(--dark)'
                            }}>
                                I was doing everything that sounded right.
                            </h3>
                            <ul style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                                <li>Build more features.</li>
                                <li>Launch faster.</li>
                                <li>Validate your idea.</li>
                                <li>Talk to users.</li>
                            </ul>

                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                But every piece of advice seemed to point in a different direction. The more I tried to follow everything, the more confusing it became. I was busy all the time, yet I wasn't sure if I was moving in the right direction.
                            </p>

                            <h3 style={{
                                fontSize: '1.35rem',
                                fontWeight: 800,
                                marginTop: '2.5rem',
                                marginBottom: '1rem',
                                color: 'var(--dark)'
                            }}>
                                At some point I realized something important.
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                <strong style={{ color: 'var(--dark)' }}>The problem wasn't effort.<br />The problem was clarity.</strong>
                            </p>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                So before jumping into another idea, I decided to pause and understand what I had missed.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                Instead of building again, I started talking to other founders. People who had built SaaS products, failed, succeeded, or were still figuring things out. I asked them simple questions about what they misunderstood early and what they would do differently if they started again.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                What surprised me was how similar their answers were. Different products. Different markets. But the same patterns kept appearing.
                            </p>

                            <ul style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                                <li>Founders confusing interest with real demand.</li>
                                <li>Founders building too much before anyone actually cared.</li>
                                <li>Founders avoiding distribution because it felt uncomfortable.</li>
                            </ul>

                            <p style={{ marginBottom: '1.25rem', fontSize: '1.15rem', fontWeight: '600', color: 'var(--dark)' }}>
                                <span className="highlight">This book is the result of those patterns and conversations.</span>
                            </p>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                In many ways, it's the book I wish I had before building my first SaaS.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1.5rem' }}>
                                <a
                                    href="https://checkout.dodopayments.com/buy/pdt_0NeETib6cXJc2tqQAn92k?quantity=1&redirect_url=https://www.howtobuildsaas.com%2Fsuccess"
                                    className="btn-primary"
                                >
                                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                                    Get The Ebook
                                </a>
                                <GuaranteeBox />
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        function PillarCard({ item, delay }) {
            const [flipped, setFlipped] = useState(false);
            
            return (
                <div 
                    className={`pillar-card ${flipped ? 'flipped' : ''}`} 
                    onClick={() => setFlipped(!flipped)}
                    style={{ 
                        animationDelay: delay,
                        '--icon-color': item.color,
                        '--icon-bg-light': item.bgLight,
                        '--icon-bg-dark': item.bgDark,
                        '--icon-glow': item.glow,
                        '--card-bg': item.cardBgLight,
                        '--card-border': item.cardBorderLight
                    }}
                >
                    <div className="pillar-card-inner">
                        {/* Front */}
                        <div className="pillar-card-front">
                            <div className="pillar-icon-wrapper">{item.icon}</div>
                            <h3 style={{
                                fontSize: '1.4rem',
                                fontWeight: 800,
                                marginBottom: '1.5rem',
                                color: 'var(--text)',
                            }}>{item.title}</h3>
                            <div className="flip-hint">Click to flip <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg></div>
                        </div>
                        {/* Back */}
                        <div className="pillar-card-back">
                            <h3 style={{
                                fontSize: '1.15rem',
                                fontWeight: 800,
                                marginBottom: '1.2rem',
                                color: 'var(--text)',
                            }}>{item.title}</h3>
                            <p style={{
                                fontSize: '0.98rem',
                                color: 'var(--text-secondary)',
                                lineHeight: 1.6,
                                margin: 0
                            }}>{item.desc}</p>
                        </div>
                    </div>
                </div>
            );
        }

        /* ──────── 3 Pillars (dark card) ──────── */
        function Pillars() {
            const [ref, isVisible] = useInView();
            const items = [
                {
                    icon: <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ color: 'var(--icon-color)' }}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>,
                    title: 'Build With Clarity',
                    desc: 'Stop guessing what works. Learn how to validate ideas properly, recognize real demand, and avoid the thinking traps that cause many SaaS products to fail before they ever find users.',
                    color: '#fbbf24',
                    bgLight: 'linear-gradient(135deg, rgba(245, 158, 11, 0.18) 0%, rgba(251, 191, 36, 0.06) 100%)',
                    bgDark: 'linear-gradient(135deg, rgba(245, 158, 11, 0.28) 0%, rgba(251, 191, 36, 0.08) 100%)',
                    glow: 'rgba(245, 158, 11, 0.45)',
                    cardBgLight: '#fffdf5',
                    cardBorderLight: 'rgba(245, 158, 11, 0.15)'
                },
                {
                    icon: <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ color: 'var(--icon-color)' }}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>,
                    title: 'Understand What Actually Matters',
                    desc: 'Focus on the decisions that truly shape early SaaS success. Learn the patterns behind positioning, simplicity, pricing, and retention so you spend less time building blindly and more time building what users actually need.',
                    color: '#10b981',
                    bgLight: 'linear-gradient(135deg, rgba(16, 185, 129, 0.18) 0%, rgba(52, 211, 153, 0.06) 100%)',
                    bgDark: 'linear-gradient(135deg, rgba(16, 185, 129, 0.28) 0%, rgba(52, 211, 153, 0.08) 100%)',
                    glow: 'rgba(16, 185, 129, 0.45)',
                    cardBgLight: '#f6fdf9',
                    cardBorderLight: 'rgba(16, 185, 129, 0.15)'
                },
                {
                    icon: <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ color: 'var(--icon-color)' }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
                    title: 'Avoid Costly Founder Mistakes',
                    desc: 'Most SaaS failures don’t happen because founders lack effort. They happen because founders misread signals, overbuild too early, and avoid uncomfortable but necessary work like distribution and user conversations. This book helps you recognize those mistakes before they cost you months of effort.',
                    color: '#ef4444',
                    bgLight: 'linear-gradient(135deg, rgba(239, 68, 68, 0.18) 0%, rgba(248, 113, 113, 0.06) 100%)',
                    bgDark: 'linear-gradient(135deg, rgba(239, 68, 68, 0.28) 0%, rgba(248, 113, 113, 0.08) 100%)',
                    glow: 'rgba(239, 68, 68, 0.45)',
                    cardBgLight: '#fff8f8',
                    cardBorderLight: 'rgba(239, 68, 68, 0.15)'
                },
            ];

            return (
                <section ref={ref} style={{ padding: '4rem 0 6rem' }}>
                    <div className={`container ${isVisible ? 'anim' : ''}`} style={{ opacity: isVisible ? 1 : 0, maxWidth: '1200px' }}>
                        <div className="pillars-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
                            {items.map((item, i) => (
                                <PillarCard key={i} item={item} delay={`${i * 0.15}s`} />
                            ))}
                        </div>
                    </div>
                </section>
            );
        }

        /* ──────── Table of Contents ──────── */
        function TableOfContents() {
            const [ref, isVisible] = useInView();
            const [openIdx, setOpenIdx] = useState(null);

            const chapters = [
                {
                    title: "SaaS Is Not About Code",
                    points: [
                        "Why technical skill is overrated early",
                        "What actually matters in the first 90 days",
                        "How non-technical founders quietly win",
                        "The illusion of “building progress”"
                    ]
                },
                {
                    title: "Why Most Ideas Feel Good but Die",
                    points: [
                        "Interest vs demand",
                        "Why validation is misunderstood",
                        "The fake signals founders trust"
                    ]
                },
                {
                    title: "Early Traction Lies",
                    points: [
                        "Why your first users mislead you",
                        "Curiosity vs commitment",
                        "What real traction looks like"
                    ]
                },
                {
                    title: "Building Before Anyone Cares",
                    points: [
                        "The Psychology of Overbuilding",
                        "The cost of delayed feedback"
                    ]
                },
                {
                    title: "Distribution Is Avoided, Not Hard",
                    points: [
                        "Why founders secretly hate distribution",
                        "Selling vs self-image",
                        "Comfort zones that kill growth",
                        "Distribution as a daily habit"
                    ]
                },
                {
                    title: "Churn Is Not a Feature Problem",
                    points: [
                        "Why users leave silently",
                        "Optional products vs necessary products",
                        "Retention psychology"
                    ]
                },
                {
                    title: "Positioning Is Everything",
                    points: [
                        "Clarity Is the Strategy",
                        "Competing against habits, not tools"
                    ]
                },
                {
                    title: "Simplicity Wins Markets",
                    points: [
                        "Decision fatigue explained",
                        "UX as psychology",
                        "Why fewer features convert more",
                        "The cost of over-choice",
                        "Making progress feel inevitable"
                    ]
                },
                {
                    title: "Pricing Is Confidence",
                    points: [
                        "Why cheap is dangerous",
                        "Pricing as a signal, not math",
                        "The fear behind underpricing"
                    ]
                },
                {
                    title: "The Emotional Cost of Building",
                    points: [
                        "Burnout nobody talks about",
                        "Comparison traps",
                        "The loneliness of uncertainty",
                        "When motivation disappears"
                    ]
                },
                {
                    title: "Ego vs Progress",
                    points: [
                        "Defensiveness disguised as confidence",
                        "Ignoring signals",
                        "Learning to listen",
                        "Detaching identity from the product",
                        "Growth starts with humility"
                    ]
                },
                {
                    title: "Playing the Long Game",
                    points: [
                        "Compounding effort",
                        "Why consistency beats intensity",
                        "How real success actually feels",
                        "When patience becomes an advantage"
                    ]
                },
                {
                    title: "Strategies That Work in Any Market",
                    points: [
                        "Patterns that repeat across SaaS",
                        "What never changes, even as tools do",
                        "How to think instead of copying"
                    ]
                },
                {
                    title: "Final Note",
                    points: [
                        "What To Do After You Finish This Book"
                    ]
                }
            ];

            return (
                <section ref={ref} id="contents" style={{ padding: '4rem 0' }}>
                    <div className="container" style={{ maxWidth: '700px' }}>
                        <div className={isVisible ? 'anim' : ''} style={{ opacity: isVisible ? 1 : 0 }}>
                            <h2 style={{
                                fontSize: '1.85rem',
                                fontWeight: 800,
                                marginBottom: '0.75rem',
                                color: 'var(--dark)'
                            }}>What's inside:</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontSize: '1.1rem' }}>
                                A collection of real lessons from patterns that repeat across early-stage SaaS.
                                Learn how founders validate ideas, avoid fake traction, and build products people actually use.
                            </p>

                            <h3 style={{
                                fontSize: '1.85rem',
                                fontWeight: 800,
                                marginTop: '2.5rem',
                                marginBottom: '1rem',
                                color: 'var(--dark)'
                            }}>Table of content:</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                                You'll start by seeing why SaaS ideas often fail even when founders work hard. Then we explore the mistakes behind validation, traction, overbuilding, and distribution.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
                                By the end, you'll understand the patterns that help founders build with clarity instead of confusion.
                            </p>

                            <div style={{ borderTop: '1px solid var(--border)' }}>
                                {chapters.map((ch, i) => (
                                    <div key={i} className="faq-item">
                                        <button className="faq-question" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
                                                <span className="chapter-num" style={{ margin: 0, fontSize: '1.1rem', minWidth: '32px' }}>{String(i + 1).padStart(2, '0')}</span>
                                                <span className="chapter-title" style={{ fontWeight: 600, fontSize: '1.1rem' }}>{ch.title}</span>
                                            </div>
                                            <span style={{
                                                transition: 'transform 0.3s',
                                                transform: openIdx === i ? 'rotate(45deg)' : 'rotate(0)',
                                                fontSize: '1.2rem',
                                                color: 'var(--text-secondary)'
                                            }}>+</span>
                                        </button>
                                        <div className={`faq-answer ${openIdx === i ? 'open' : ''}`}>
                                            <div className="faq-answer-inner">
                                                <ul style={{ listStyle: 'none', paddingLeft: '3rem', marginTop: '0.25rem', marginBottom: '0' }}>
                                                    {ch.points.map((point, j) => (
                                                        <li key={j} style={{ color: 'var(--text-secondary)', marginBottom: '0.6rem', position: 'relative', fontSize: '1.05rem', display: 'flex' }}>
                                                            <span style={{ color: 'var(--accent)', marginRight: '10px', fontWeight: 'bold' }}>•</span>
                                                            <span>{point}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* CTA Button after chapters */}
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    marginTop: '3rem',
                                    position: 'relative'
                                }}>
                                    <a
                                        href="https://checkout.dodopayments.com/buy/pdt_0NeETib6cXJc2tqQAn92k?quantity=1&redirect_url=https://www.howtobuildsaas.com%2Fsuccess"
                                        className="btn-primary"
                                    >
                                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                                        Get The Ebook
                                    </a>
                                    <GuaranteeBox />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        /* ──────── Who Is This For ──────── */
        function WhoIsThisFor() {
            const [ref, isVisible] = useInView();

            const forYou = [
                "You’re a first-time founder trying to build your first SaaS",
                "You feel busy building but aren’t sure if you’re moving in the right direction",
                "You want to validate ideas before spending months on the wrong product",
                "You want to understand the patterns behind traction, positioning, and retention",
            ];

            const notForYou = [
                "You’re looking for quick startup hacks or growth tricks",
                "You expect success without talking to users or testing ideas",
                "You want tools and tactics instead of learning how to think clearly",
                "You already built and scaled multiple SaaS companies",
            ];

            return (
                <section ref={ref} id="audience" style={{ padding: '6rem 0' }}>
                    <div className="container" style={{ maxWidth: '950px' }}>
                        <div className={isVisible ? 'anim' : ''} style={{ opacity: isVisible ? 1 : 0 }}>
                            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                                <h2 style={{
                                    fontSize: '2.2rem',
                                    fontWeight: 900,
                                    marginBottom: '1rem',
                                    color: 'var(--dark)'
                                }}>Who is this Ebook for?</h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.7 }}>
                                    This book is written for first-time founders trying to build their first SaaS and understand what actually makes a product succeed or quietly fail.
                                </p>
                            </div>

                            <div className="for-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '2.5rem' }}>
                                {/* For you */}
                                <div className="audience-card-positive">
                                    <span className="audience-badge audience-badge-pos">THE TARGET FOUNDER</span>
                                    <h3 style={{
                                        fontSize: '1.45rem',
                                        fontWeight: 800,
                                        marginBottom: '2rem',
                                        color: 'var(--dark)',
                                    }}>This book is for you if...</h3>
                                    <ul style={{ padding: 0, listStyle: 'none', margin: 0 }}>
                                        {forYou.map((item, i) => (
                                            <li key={i} style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'flex-start', gap: '1rem', fontSize: '1.02rem' }}>
                                                <span className="icon" style={{ 
                                                    color: '#2563eb', 
                                                    background: 'rgba(37, 99, 235, 0.08)',
                                                    width: '24px',
                                                    height: '24px',
                                                    borderRadius: '50%',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    flexShrink: 0,
                                                    fontSize: '0.85rem',
                                                    fontWeight: 'bold',
                                                    marginTop: '2px'
                                                }}>✓</span>
                                                <span style={{ lineHeight: 1.6, color: 'var(--text)' }}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Not for you */}
                                <div className="audience-card-negative">
                                    <span className="audience-badge audience-badge-neg">THE EXCLUSIONS</span>
                                    <h3 style={{
                                        fontSize: '1.45rem',
                                        fontWeight: 800,
                                        marginBottom: '2rem',
                                        color: '#ffffff',
                                    }}>This book might not be for you if...</h3>
                                    <ul style={{ padding: 0, listStyle: 'none', margin: 0 }}>
                                        {notForYou.map((item, i) => (
                                            <li key={i} style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'flex-start', gap: '1rem', fontSize: '1.02rem' }}>
                                                <span className="icon" style={{ 
                                                    color: '#ef4444', 
                                                    background: 'rgba(239, 68, 68, 0.12)',
                                                    width: '24px',
                                                    height: '24px',
                                                    borderRadius: '50%',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    flexShrink: 0,
                                                    fontSize: '0.85rem',
                                                    fontWeight: 'bold',
                                                    marginTop: '2px'
                                                }}>✕</span>
                                                <span style={{ lineHeight: 1.6, color: '#e2e8f0' }}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        /* ──────── Buy Now CTA ──────── */
        function BuyNow() {
            const [ref, isVisible] = useInView();
            return (
                <section id="buy" ref={ref} style={{ padding: '4rem 0 3rem', background: 'var(--bg-soft)' }}>
                    <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
                        <div className={isVisible ? 'anim' : ''} style={{ opacity: isVisible ? 1 : 0 }}>
                            <h2 style={{
                                fontSize: '1.85rem',
                                fontWeight: 800,
                                lineHeight: 1.3,
                                marginBottom: '1rem',
                                color: 'var(--dark)'
                            }}>Ready to build your SaaS the smart way?</h2>
                            <p style={{
                                color: 'var(--text-secondary)',
                                marginBottom: '2rem',
                                fontSize: '1.05rem'
                            }}>
                                Stop guessing and start building. Get all 14 chapters and every framework I've learned
                                from years of building SaaS products — for just <span style={{ textDecoration: 'line-through', opacity: 0.5, marginRight: '6px' }}>$19.99</span><strong style={{ color: 'var(--accent)', fontSize: '1.15rem' }}>$14.99</strong>.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <a
                                    href="https://checkout.dodopayments.com/buy/pdt_0NeETib6cXJc2tqQAn92k?quantity=1&redirect_url=https://www.howtobuildsaas.com%2Fsuccess"
                                    className="btn-primary"
                                    style={{ fontSize: '1.1rem', padding: '1.1rem 2.5rem' }}
                                >
                                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                                    Get The Ebook
                                </a>

                                <p style={{
                                    marginTop: '1.25rem',
                                    fontSize: '0.85rem',
                                    color: 'var(--text-secondary)'
                                }}>PDF &nbsp;&nbsp; Instant download &nbsp;&nbsp; Read on any device</p>

                                <GuaranteeBox />
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        /* ──────── FAQ ──────── */
        function FAQ() {
            const [ref, isVisible] = useInView();
            const [openIdx, setOpenIdx] = useState(null);

            const items = [
                {
                    q: 'What format is the ebook?',
                    a: 'You get a clean PDF that works on any device. Read it on your computer, tablet, phone, or even print it out.',
                },
                {
                    q: 'Is this for beginners?',
                    a: "Yes, but it's not just for beginners. Whether you're pre-launch or already have paying customers, you'll find actionable tactics to accelerate your growth.",
                },
                {
                    q: 'How long is the ebook?',
                    a: "150+ pages across 14 chapters. It's designed to be read in a few hours, but you'll keep coming back to reference specific frameworks as you build.",
                },
                {
                    q: 'Do I need to know how to code?',
                    a: 'No. The strategies cover validation, pricing, growth, and operations — not code. These principles apply whether you code yourself or hire a team.',
                },
                {
                    q: 'How do I get the ebook?',
                    a: "After purchase, you'll get an email with an instant download link. You'll have the ebook in your hands within minutes.",
                },
            ];

            return (
                <section ref={ref} id="faq" style={{ padding: '4rem 0' }}>
                    <div className="container" style={{ maxWidth: '700px' }}>
                        <div className={isVisible ? 'anim' : ''} style={{ opacity: isVisible ? 1 : 0 }}>
                            <h2 style={{
                                fontSize: '1.85rem',
                                fontWeight: 800,
                                marginBottom: '0.75rem',
                                color: 'var(--dark)'
                            }}>Got some questions?</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                Here are a few answers to things you might be wondering about.
                            </p>

                            <div>
                                {items.map((item, i) => (
                                    <div key={i} className="faq-item">
                                        <button className="faq-question" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                                            <span className="chapter-title">{item.q}</span>
                                            <span style={{
                                                transition: 'transform 0.3s',
                                                transform: openIdx === i ? 'rotate(45deg)' : 'rotate(0)',
                                                fontSize: '1.2rem',
                                                color: 'var(--text-secondary)'
                                            }}>+</span>
                                        </button>
                                        <div className={`faq-answer ${openIdx === i ? 'open' : ''}`}>
                                            <div className="faq-answer-inner">
                                                <p style={{ marginTop: '0.5rem' }}>{item.a}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            );
        }



        /* ──────── Footer ──────── */
        function Footer() {
            return (
                <footer>
                    <div className="container" style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
                            <span style={{ fontWeight: 700, color: 'var(--dark)', fontSize: '1.2rem', lineHeight: 1.4, maxWidth: '500px' }}>
                                The SaaS Secrets Nobody Tells You
                            </span>
                            <a href="https://x.com/1Umairshaikh" target="_blank" rel="noopener noreferrer" className="footer-social">
                                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                                Umair Shaikh
                            </a>
                            <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>© 2026 Umair Shaikh. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            );
        }

        /* ──────── App ──────── */
        export default function App() {
            const [theme, setTheme] = useState(() => {
                return localStorage.getItem('theme') || 'light';
            });

            useEffect(() => {
                document.body.classList.toggle('dark-mode', theme === 'dark');
                localStorage.setItem('theme', theme);

                // Initialize Dodo Payments SDK
                DodoPayments.Initialize({
                    mode: 'live', // Change to 'test' if needed
                    displayType: 'overlay'
                });
            }, [theme]);

            const toggleTheme = () => {
                setTheme(prev => prev === 'light' ? 'dark' : 'light');
            };

            return (
                <>
                    <SparkBackground />
                    <Navbar theme={theme} toggleTheme={toggleTheme} />
                    <Hero theme={theme} />
                    <Story />
                    <Pillars />
                    <TableOfContents />
                    <WhoIsThisFor />
                    <FAQ />
                    <BuyNow />

                    <Footer />
                </>
            );
        }
