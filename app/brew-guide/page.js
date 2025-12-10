import BrewMethodCard from '@/components/BrewMethodCard/BrewMethodCard'
import brewMethods from '@/data/brew-methods.json'
import styles from './page.module.css'

export default function BrewGuidePage() {
    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={`container ${styles.heroContainer}`}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>
                            Master the <span className={styles.highlight}>Art of Brewing</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            From pour-over to espresso, learn the precise techniques that transform
                            great beans into extraordinary cups. Each method tells a different story,
                            reveals distinct flavors, and offers its own meditative ritual.
                        </p>
                        <div className={styles.heroFeatures}>
                            <div className={styles.featureItem}>
                                <span className={styles.featureIcon}>📖</span>
                                <span>Step-by-Step Guides</span>
                            </div>
                            <div className={styles.featureItem}>
                                <span className={styles.featureIcon}>💡</span>
                                <span>Expert Tips</span>
                            </div>
                            <div className={styles.featureItem}>
                                <span className={styles.featureIcon}>🔧</span>
                                <span>Troubleshooting</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Comparison */}
            <section className={styles.comparisonSection}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Find Your Method</h2>
                    <p className={styles.sectionSubtitle}>
                        Compare brewing methods at a glance to find what fits your lifestyle
                    </p>
                    <div className={styles.comparisonGrid}>
                        {brewMethods.map(method => (
                            <div key={method.id} className={styles.comparisonCard}>
                                <h3>{method.name}</h3>
                                <div className={styles.comparisonDetail}>
                                    <span className={styles.label}>Difficulty</span>
                                    <span className={styles.value}>{method.difficulty}</span>
                                </div>
                                <div className={styles.comparisonDetail}>
                                    <span className={styles.label}>Time</span>
                                    <span className={styles.value}>{method.brewTime}</span>
                                </div>
                                <div className={styles.comparisonDetail}>
                                    <span className={styles.label}>Yields</span>
                                    <span className={styles.value}>{method.yield}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brew Methods */}
            <section className={styles.methodsSection}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Complete Brew Guides</h2>
                    <p className={styles.sectionSubtitle}>
                        Detailed instructions, tips, and troubleshooting for each brewing method
                    </p>
                    <div className={styles.methodsGrid}>
                        {brewMethods.map(method => (
                            <BrewMethodCard key={method.id} method={method} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Coffee Science */}
            <section className={styles.scienceSection}>
                <div className="container">
                    <div className={styles.scienceContent}>
                        <h2>The Science of Extraction</h2>
                        <div className={styles.scienceGrid}>
                            <div className={styles.scienceCard}>
                                <span className={styles.scienceIcon}>🌡️</span>
                                <h3>Temperature</h3>
                                <p>
                                    Water temperature affects extraction speed and which compounds dissolve.
                                    Higher temps (95°C+) extract faster but risk bitterness. Lower temps
                                    (85-90°C) are gentler, preserving delicate flavors.
                                </p>
                            </div>
                            <div className={styles.scienceCard}>
                                <span className={styles.scienceIcon}>⚖️</span>
                                <h3>Grind Size</h3>
                                <p>
                                    Finer grinds increase surface area, speeding extraction. Coarser grinds
                                    slow it down. Match grind to brew time: espresso (30s) needs fine,
                                    French press (4min) needs coarse.
                                </p>
                            </div>
                            <div className={styles.scienceCard}>
                                <span className={styles.scienceIcon}>⏱️</span>
                                <h3>Contact Time</h3>
                                <p>
                                    How long water and coffee interact determines extraction level.
                                    Under-extracted = sour, over-extracted = bitter. The sweet spot?
                                    18-22% extraction for balanced flavor.
                                </p>
                            </div>
                            <div className={styles.scienceCard}>
                                <span className={styles.scienceIcon}>💧</span>
                                <h3>Coffee-to-Water Ratio</h3>
                                <p>
                                    The golden ratio is 1:15-1:17 (coffee:water). More coffee = stronger,
                                    less water = more concentrated. Adjust to taste, but stay within range
                                    for optimal extraction.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <h2>Ready to brew better coffee?</h2>
                        <p>Start with fresh, quality beans for the best results</p>
                        <a href="/find-coffee" className="btn btn-primary">
                            Find Your Perfect Coffee
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}
