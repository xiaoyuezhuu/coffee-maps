'use client'
import { Suspense, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import RegionCard from '@/components/RegionCard/RegionCard'
import Image from 'next/image'
import subregions from '@/data/subregions.json'
import styles from './page.module.css'

function AtlasContent() {
    const searchParams = useSearchParams()
    const [selectedRegion, setSelectedRegion] = useState(null)
    const [filterFlavor, setFilterFlavor] = useState('all')

    useEffect(() => {
        const regionId = searchParams.get('region')
        if (regionId) {
            const region = subregions.find(r => r.id === regionId)
            if (region) {
                setSelectedRegion(region)
            }
        }
    }, [searchParams])


    // Get all unique flavors for filtering
    const allFlavors = ['all', ...new Set(
        subregions.flatMap(r => r.flavorProfile)
    )].slice(0, 13) // Limit for UI cleanliness

    // Filter regions based on selected flavor
    const filteredRegions = filterFlavor === 'all'
        ? subregions
        : subregions.filter(r => r.flavorProfile.includes(filterFlavor))

    // Get unique country count
    const countryCount = new Set(subregions.map(r => r.country)).size

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={`container ${styles.heroContainer}`}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>
                            Explore <span className={styles.highlight}>Legendary Coffee Origins</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            Journey through the world&apos;s most renowned coffee-growing subregions,
                            each with its own unique terroir, flavor profile, and rich history.
                            Discover what makes each origin special.
                        </p>
                        <div className={styles.heroStats}>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>{subregions.length}</span>
                                <span className={styles.statLabel}>Subregions</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>{countryCount}</span>
                                <span className={styles.statLabel}>Countries</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>∞</span>
                                <span className={styles.statLabel}>Flavor Profiles</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.heroDecoration}>
                    <div className={styles.globe}>🌍</div>
                </div>
            </section>

            {/* Filter Section */}
            <section className={styles.filterSection}>
                <div className="container">
                    <div className={styles.filterHeader}>
                        <h2 className={styles.filterTitle}>Filter by Flavor</h2>
                        <p className={styles.filterDescription}>
                            Discover subregions by their dominant flavor characteristics
                        </p>
                    </div>
                    <div className={styles.filterTags}>
                        {allFlavors.map(flavor => (
                            <button
                                key={flavor}
                                className={`${styles.filterTag} ${filterFlavor === flavor ? styles.active : ''
                                    }`}
                                onClick={() => setFilterFlavor(flavor)}
                            >
                                {flavor === 'all' ? 'All Subregions' : flavor}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Regions Grid */}
            <section className={styles.regionsSection}>
                <div className="container">
                    <div className={styles.regionsGrid}>
                        {filteredRegions.map(region => (
                            <RegionCard
                                key={region.id}
                                region={region}
                                onSelect={setSelectedRegion}
                            />
                        ))}
                    </div>

                    {filteredRegions.length === 0 && (
                        <div className={styles.noResults}>
                            <p>No subregions found with this flavor profile. Try another filter!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Region Detail Modal */}
            {selectedRegion && (
                <div className={styles.modal} onClick={() => setSelectedRegion(null)}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHero}>
                            <Image
                                src={selectedRegion.image}
                                alt={selectedRegion.name}
                                fill
                                className={styles.modalHeroImage}
                            />
                            <div className={styles.modalHeroOverlay}>
                                <div className={styles.modalHeroContent}>
                                    <h2>{selectedRegion.name}</h2>
                                    <span className={styles.modalCountry}>{selectedRegion.country}</span>
                                </div>
                            </div>
                            <button
                                className={styles.closeButton}
                                onClick={() => setSelectedRegion(null)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className={styles.modalBody}>
                            <div className={styles.modalSection}>
                                <h3>About This Subregion</h3>
                                <p>{selectedRegion.description}</p>
                                {selectedRegion.famousFor && (
                                    <div className={styles.famousFor}>
                                        <strong>Famous For:</strong> {selectedRegion.famousFor}
                                    </div>
                                )}
                            </div>

                            <div className={styles.modalSection}>
                                <h3>Climate & Geography</h3>
                                <div className={styles.detailGrid}>
                                    <div className={styles.detailItem}>
                                        <span className={styles.detailLabel}>Altitude</span>
                                        <span className={styles.detailValue}>{selectedRegion.altitude}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <span className={styles.detailLabel}>Climate</span>
                                        <span className={styles.detailValue}>{selectedRegion.climate}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <span className={styles.detailLabel}>Soil</span>
                                        <span className={styles.detailValue}>{selectedRegion.soil}</span>
                                    </div>
                                    <div className={styles.detailItem}>
                                        <span className={styles.detailLabel}>Harvest</span>
                                        <span className={styles.detailValue}>{selectedRegion.harvest}</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.modalSection}>
                                <h3>Processing & Production</h3>
                                <div className={styles.processingList}>
                                    {selectedRegion.processing.map((method, idx) => (
                                        <span key={idx} className={styles.processingTag}>{method}</span>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.modalSection}>
                                <h3>Flavor Profile</h3>
                                <div className={styles.flavorList}>
                                    {selectedRegion.flavorProfile.map((flavor, idx) => (
                                        <span key={idx} className={styles.flavorBadge}>{flavor}</span>
                                    ))}
                                </div>
                                <div className={styles.characteristics}>
                                    <div className={styles.charItem}>
                                        <strong>Acidity:</strong> {selectedRegion.acidity}
                                    </div>
                                    <div className={styles.charItem}>
                                        <strong>Body:</strong> {selectedRegion.body}
                                    </div>
                                    <div className={styles.charItem}>
                                        <strong>Complexity:</strong> {selectedRegion.complexity}
                                    </div>
                                </div>
                            </div>

                            <div className={styles.modalSection}>
                                <h3>Characteristics</h3>
                                <p className={styles.characteristicsText}>{selectedRegion.characteristics}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default function CoffeeAtlasPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <AtlasContent />
        </Suspense>
    )
}
