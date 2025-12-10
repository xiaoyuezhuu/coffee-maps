'use client'
import { Suspense, useState, useEffect } from 'react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import VarietalCard from '@/components/VarietalCard/VarietalCard'
import varietals from '@/data/varietals.json'
import styles from './page.module.css'

function BeantopiaContent() {
    const [selectedVarietal, setSelectedVarietal] = useState(null)
    const searchParams = useSearchParams()

    useEffect(() => {
        const varietalId = searchParams.get('varietal')
        if (varietalId) {
            const varietal = varietals.find(v => v.id === varietalId)
            if (varietal) {
                setSelectedVarietal(varietal)
            }
        }
    }, [searchParams])

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={`container ${styles.heroContainer}`}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>
                            Explore our <span className={styles.highlight}>Beanotopia</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            Dive deep into the botanical heritage of coffee. Explore the distinct lineages and sensory profiles
                            that distinguish every varietal -- from the heirloom Typica to the rare and prized Gesha.
                        </p>
                    </div>
                </div>
                <div className={styles.heroDecoration}>
                    <div className={styles.bean}>🫘</div>
                </div>
            </section>

            {/* Varietals Grid */}
            <section className={styles.varietalsSection}>
                <div className="container">
                    <div className={styles.grid}>
                        {varietals.map(varietal => (
                            <VarietalCard
                                key={varietal.id}
                                varietal={varietal}
                                onSelect={setSelectedVarietal}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Varietal Detail Modal */}
            {selectedVarietal && (
                <div className={styles.modal} onClick={() => setSelectedVarietal(null)}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHero}>
                            {selectedVarietal.image ? (
                                <Image
                                    src={selectedVarietal.image}
                                    alt={selectedVarietal.name}
                                    fill
                                    className={styles.modalHeroImage}
                                />
                            ) : (
                                <div className={styles.modalHeroPlaceholder}>
                                    <span className={styles.modalEmoji}>☕</span>
                                </div>
                            )}
                            <div className={styles.modalHeroOverlay}>
                                <div className={styles.modalHeroContent}>
                                    <h2>{selectedVarietal.name}</h2>
                                    <div className={styles.modalMeta}>
                                        <div className={styles.metaItem}>
                                            <span className={styles.metaLabel}>Origin</span>
                                            <span className={styles.metaValue}>{selectedVarietal.origin}</span>
                                        </div>
                                        <div className={styles.metaDivider}>•</div>
                                        <div className={styles.metaItem}>
                                            <span className={styles.metaLabel}>Family</span>
                                            <span className={styles.metaValue}>{selectedVarietal.family}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button
                                className={styles.closeButton}
                                onClick={() => setSelectedVarietal(null)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className={styles.modalBody}>
                            <div className={styles.modalSection}>
                                <h3>About This Varietal</h3>
                                <p>{selectedVarietal.description}</p>
                            </div>

                            <div className={styles.modalSection}>
                                <h3>Flavor Profile</h3>
                                <div className={styles.flavorList}>
                                    {selectedVarietal.flavorProfile.map((flavor, idx) => (
                                        <span key={idx} className={styles.flavorBadge}>{flavor}</span>
                                    ))}
                                </div>
                                <div className={styles.tastingNotes}>
                                    <strong>Tasting Notes:</strong> {selectedVarietal.tastingNotes}
                                </div>
                            </div>

                            <div className={styles.modalSection}>
                                <h3>Characteristics</h3>
                                <div className={styles.detailGrid}>
                                    <div className={styles.detailItem}>
                                        <span className={styles.detailLabel}>Yield</span>
                                        <span className={styles.detailValue}>{selectedVarietal.characteristics.yieldPotential}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <span className={styles.detailLabel}>Resistance</span>
                                        <span className={styles.detailValue}>{selectedVarietal.characteristics.diseaseResistance}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <span className={styles.detailLabel}>Cup Quality</span>
                                        <span className={styles.detailValue}>{selectedVarietal.characteristics.cupQuality}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <span className={styles.detailLabel}>Ideal Altitude</span>
                                        <span className={styles.detailValue}>{selectedVarietal.idealAltitude}</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.modalSection}>
                                <h3>History</h3>
                                <p>{selectedVarietal.history}</p>
                            </div>

                            <div className={styles.row}>
                                <div className={styles.halfSection}>
                                    <h3>Processing</h3>
                                    <div className={styles.tagList}>
                                        {selectedVarietal.characteristics.optimalProcessing.map((method, idx) => (
                                            <span key={idx} className={styles.processingTag}>{method}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.halfSection}>
                                    <h3>Brew Methods</h3>
                                    <div className={styles.tagList}>
                                        {selectedVarietal.idealBrewMethods.map((method, idx) => (
                                            <span key={idx} className={styles.brewTag}>{method}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className={styles.modalSection}>
                                <h3>Famous Producers</h3>
                                <ul className={styles.producerList}>
                                    {selectedVarietal.famousProducers.map((producer, idx) => (
                                        <li key={idx}>{producer}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className={styles.priceSection}>
                                <span className={styles.priceLabel}>Typical Price Range</span>
                                <span className={styles.priceValue}>{selectedVarietal.price}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default function BeantopiaPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BeantopiaContent />
        </Suspense>
    )
}
