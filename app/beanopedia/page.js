'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import styles from './page.module.css'
import VarietalCard from '@/components/VarietalCard/VarietalCard'
import varietalsData from '@/data/varietals.json'

export default function BeanopediaPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedFamily, setSelectedFamily] = useState('all')
    const [selectedPriceRange, setSelectedPriceRange] = useState('all')

    // Extract unique families from data
    const families = useMemo(() => {
        const uniqueFamilies = [...new Set(varietalsData.map(v => v.family))]
        return ['all', ...uniqueFamilies]
    }, [])

    // Filter varietals based on search and filters
    const filteredVarietals = useMemo(() => {
        return varietalsData.filter(varietal => {
            // Search filter
            const matchesSearch = varietal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                varietal.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                varietal.flavorProfile.some(flavor =>
                    flavor.toLowerCase().includes(searchTerm.toLowerCase())
                )

            // Family filter
            const matchesFamily = selectedFamily === 'all' || varietal.family === selectedFamily

            // Price filter
            let matchesPrice = true
            if (selectedPriceRange !== 'all') {
                const priceText = varietal.price.toLowerCase()
                if (selectedPriceRange === 'moderate') {
                    matchesPrice = priceText.includes('moderate')
                } else if (selectedPriceRange === 'premium') {
                    matchesPrice = priceText.includes('premium') && !priceText.includes('ultra')
                } else if (selectedPriceRange === 'ultra-premium') {
                    matchesPrice = priceText.includes('ultra')
                }
            }

            return matchesSearch && matchesFamily && matchesPrice
        })
    }, [searchTerm, selectedFamily, selectedPriceRange])

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.breadcrumb}>
                        <Link href="/">Home</Link>
                        <span>→</span>
                        <span>Beanopedia</span>
                    </div>
                    <h1 className={styles.title}>
                        <span className={styles.emoji}>📚</span>
                        Beanopedia
                    </h1>
                    <p className={styles.subtitle}>
                        Explore the fascinating world of coffee varietals. Discover their origins,
                        unique flavor profiles, and what makes each one special.
                    </p>
                </div>
            </section>

            {/* Filters Section */}
            <section className={styles.filtersSection}>
                <div className="container">
                    <div className={styles.filters}>
                        {/* Search */}
                        <div className={styles.searchBox}>
                            <span className={styles.searchIcon}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search varietals, origins, flavors..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className={styles.searchInput}
                            />
                            {searchTerm && (
                                <button
                                    className={styles.clearButton}
                                    onClick={() => setSearchTerm('')}
                                    aria-label="Clear search"
                                >
                                    ✕
                                </button>
                            )}
                        </div>

                        {/* Family Filter */}
                        <div className={styles.filterGroup}>
                            <label htmlFor="family-filter" className={styles.filterLabel}>
                                Family:
                            </label>
                            <select
                                id="family-filter"
                                value={selectedFamily}
                                onChange={(e) => setSelectedFamily(e.target.value)}
                                className={styles.filterSelect}
                            >
                                {families.map(family => (
                                    <option key={family} value={family}>
                                        {family === 'all' ? 'All Families' : family}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Price Range Filter */}
                        <div className={styles.filterGroup}>
                            <label htmlFor="price-filter" className={styles.filterLabel}>
                                Price Range:
                            </label>
                            <select
                                id="price-filter"
                                value={selectedPriceRange}
                                onChange={(e) => setSelectedPriceRange(e.target.value)}
                                className={styles.filterSelect}
                            >
                                <option value="all">All Prices</option>
                                <option value="moderate">Moderate</option>
                                <option value="premium">Premium</option>
                                <option value="ultra-premium">Ultra-Premium</option>
                            </select>
                        </div>
                    </div>

                    {/* Results Count */}
                    <div className={styles.resultsCount}>
                        Showing {filteredVarietals.length} of {varietalsData.length} varietals
                    </div>
                </div>
            </section>

            {/* Varietals Grid */}
            <section className={styles.varietalsSection}>
                <div className="container">
                    {filteredVarietals.length > 0 ? (
                        <div className={styles.varietalsGrid}>
                            {filteredVarietals.map(varietal => (
                                <VarietalCard key={varietal.id} varietal={varietal} />
                            ))}
                        </div>
                    ) : (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>🔍</div>
                            <h3>No varietals found</h3>
                            <p>Try adjusting your search or filters</p>
                            <button
                                className="btn btn-outline"
                                onClick={() => {
                                    setSearchTerm('')
                                    setSelectedFamily('all')
                                    setSelectedPriceRange('all')
                                }}
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Info Section */}
            <section className={styles.infoSection}>
                <div className="container">
                    <div className={styles.infoGrid}>
                        <div className={styles.infoCard}>
                            <div className={styles.infoIcon}>🌱</div>
                            <h3>Understanding Varietals</h3>
                            <p>
                                Coffee varietals are different genetic varieties of the coffee plant.
                                Each has unique characteristics that influence flavor, aroma, and growing requirements.
                            </p>
                        </div>
                        <div className={styles.infoCard}>
                            <div className={styles.infoIcon}>🗺️</div>
                            <h3>Terroir Matters</h3>
                            <p>
                                The same varietal can taste dramatically different based on where it&apos;s grown.
                                Altitude, soil, climate, and processing all play crucial roles.
                            </p>
                        </div>
                        <div className={styles.infoCard}>
                            <div className={styles.infoIcon}>🔬</div>
                            <h3>Cupping Notes</h3>
                            <p>
                                Professional tasters use a standardized process to evaluate coffee.
                                Learning to identify flavors takes practice but enhances your coffee experience.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
