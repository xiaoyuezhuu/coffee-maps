import ProcessCard from '@/components/ProcessCard/ProcessCard'
import processes from '@/data/processes.json'
import styles from './page.module.css'

export default function ProcessingPage() {
    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={`container ${styles.heroContainer}`}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>
                            The alchemy of <span className={styles.highlight}>Coffee Processing</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            How coffee cherries become the beans we love. Processing methods
                            dramatically influence flavor, body, and acidity—transforming the same
                            cherry into vastly different taste experiences.
                        </p>
                        <div className={styles.heroStats}>
                            <div className={styles.statItem}>
                                <span className={styles.statIcon}>💧</span>
                                <span className={styles.statLabel}>Washed</span>
                                <span className={styles.statDesc}>Clean & Bright</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statIcon}>☀️</span>
                                <span className={styles.statLabel}>Natural</span>
                                <span className={styles.statDesc}>Fruity & Bold</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statIcon}>🍯</span>
                                <span className={styles.statLabel}>Honey</span>
                                <span className={styles.statDesc}>Sweet & Balanced</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Educational Intro */}
            <section className={styles.introSection}>
                <div className="container">
                    <div className={styles.introContent}>
                        <h2>Why Processing Matters</h2>
                        <p>
                            Processing is the method by which coffee cherries are transformed into
                            green beans ready for roasting. Each method affects the final flavor in
                            profound ways—manipulating fermentation, controlling moisture, and
                            determining which sugars and acids develop during drying.
                        </p>
                        <p>
                            The same coffee from the same farm can taste completely different
                            depending on how it&apos;s processed. Understanding these methods unlocks
                            a deeper appreciation for the craft behind every cup.
                        </p>
                    </div>
                </div>
            </section>

            {/* Processing Methods Grid */}
            <section className={styles.methodsSection}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Explore Processing Methods</h2>
                    <div className={styles.methodsGrid}>
                        {processes.map(process => (
                            <ProcessCard key={process.id} process={process} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Comparison Chart */}
            <section className={styles.comparisonSection}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Quick Comparison</h2>
                    <div className={styles.comparisonTable}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Method</th>
                                    <th>Water Usage</th>
                                    <th>Processing Time</th>
                                    <th>Flavor Profile</th>
                                </tr>
                            </thead>
                            <tbody>
                                {processes.slice(0, 5).map(process => (
                                    <tr key={process.id}>
                                        <td className={styles.methodName}>{process.name}</td>
                                        <td>{process.waterUsage}</td>
                                        <td>
                                            {process.id === 'washed' && '10-14 days'}
                                            {process.id === 'natural' && '3-4 weeks'}
                                            {process.id === 'honey' && '1-3 weeks'}
                                            {process.id === 'anaerobic' && '1-3 weeks'}
                                            {process.id === 'wet-hulled' && '2-4 days'}
                                        </td>
                                        <td>
                                            <div className={styles.profileTags}>
                                                {process.flavorImpact?.commonNotes?.slice(0, 3).map((note, idx) => (
                                                    <span key={idx} className={styles.profileTag}>{note}</span>
                                                ))}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <h2>Ready to taste the difference?</h2>
                        <p>Try the same origin processed in different ways to experience how much impact processing has on flavor.</p>
                        <a href="/find-coffee" className="btn btn-primary">
                            Find Your Perfect Coffee
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}
