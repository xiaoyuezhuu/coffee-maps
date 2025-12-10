import Link from 'next/link'
import Image from 'next/image'
import styles from './page.module.css'

export default function Home() {
    const features = [
        {
            icon: '🗺️',
            title: 'Coffee Atlas',
            description: 'Explore coffee-growing regions around the world and discover their unique characteristics.',
            href: '/atlas',
            color: 'var(--color-ethiopian-berry)'
        },
        {
            icon: '📚',
            title: 'Beanopedia',
            description: 'Deep dive into coffee varietals, their origins, and flavor profiles.',
            href: '/beanopedia',
            color: 'var(--color-colombian-citrus)'
        },
        {
            icon: '🔬',
            title: 'Processing Methods',
            description: 'Learn how different processing methods create unique flavors.',
            href: '/processing',
            color: 'var(--color-brazilian-nut)'
        },
        {
            icon: '☕',
            title: 'Brew Guides',
            description: 'Step-by-step guides for perfecting your coffee brewing technique.',
            href: '/brew-guide',
            color: 'var(--color-guatemalan-cocoa)'
        },
        {
            icon: '✨',
            title: 'Find Your Coffee',
            description: 'Personalized recommendations based on your taste preferences.',
            href: '/find-coffee',
            color: 'var(--color-primary)'
        },
    ]

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={`container ${styles.heroContainer}`}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>
                            Discover the <span className={styles.highlight}>Art & Science</span> of Coffee
                        </h1>
                        <p className={styles.heroDescription}>
                            From bean to cup, explore the intricate world of specialty coffee.
                            Learn about varietals, origins, processing methods, and brewing techniques
                            that transform coffee cherries into extraordinary experiences.
                        </p>
                        <div className={styles.heroActions}>
                            <Link href="/find-coffee" className="btn btn-primary">
                                Find Your Perfect Coffee
                            </Link>
                            <Link href="/beanopedia" className="btn btn-outline">
                                Explore Beanopedia
                            </Link>
                        </div>
                    </div>
                    <div className={styles.heroImage}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src="/images/main-coffee-beans.jpg"
                                alt="Beautiful pour-over coffee being brewed"
                                width={600}
                                height={600}
                                priority
                                className={styles.image}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className={styles.features}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Explore Kaffeine Academy</h2>
                    <p className={styles.sectionDescription}>
                        Everything you need to become a coffee connoisseur
                    </p>
                    <div className={styles.featureGrid}>
                        {features.map((feature) => (
                            <Link
                                key={feature.href}
                                href={feature.href}
                                className={styles.featureCard}
                            >
                                <div
                                    className={styles.featureIcon}
                                    style={{ backgroundColor: `${feature.color}20` }}
                                >
                                    <span style={{ fontSize: '2.5rem' }}>{feature.icon}</span>
                                </div>
                                <h3 className={styles.featureTitle}>{feature.title}</h3>
                                <p className={styles.featureDescription}>{feature.description}</p>
                                <div className={styles.featureArrow}>→</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className={styles.stats}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>20+</div>
                            <div className={styles.statLabel}>Coffee Varietals</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>10+</div>
                            <div className={styles.statLabel}>Growing Regions</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>6+</div>
                            <div className={styles.statLabel}>Processing Methods</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>5+</div>
                            <div className={styles.statLabel}>Brew Techniques</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <h2 className={styles.ctaTitle}>Ready to Start Your Coffee Journey?</h2>
                        <p className={styles.ctaDescription}>
                            Take our quick quiz to discover coffees perfectly matched to your palate
                        </p>
                        <Link href="/find-coffee" className="btn btn-primary">
                            Take the Quiz
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
