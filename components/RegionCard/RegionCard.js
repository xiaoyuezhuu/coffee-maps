'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './RegionCard.module.css'

export default function RegionCard({ region, onSelect }) {
    const [isHovered, setIsHovered] = useState(false)

    // Get primary flavor color based on first flavor characteristic
    const getPrimaryColor = () => {
        const flavorColors = {
            floral: 'var(--color-ethiopian-berry)',
            berry: 'var(--color-ethiopian-berry)',
            jasmine: 'var(--color-ethiopian-berry)',
            citrus: 'var(--color-colombian-citrus)',
            chocolate: 'var(--color-guatemalan-cocoa)',
            nuts: 'var(--color-brazilian-nut)',
            'black currant': 'var(--color-kenyan-tomato)',
            blackcurrant: 'var(--color-kenyan-tomato)',
            winey: 'var(--color-ethiopian-berry)',
            'wine-like': 'var(--color-ethiopian-berry)'
        }

        const primaryFlavor = region.flavorProfile?.[0]?.toLowerCase() || ''
        return flavorColors[primaryFlavor] || 'var(--color-primary)'
    }

    return (
        <div
            className={styles.card}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => onSelect(region)}
            style={{
                '--card-accent': getPrimaryColor()
            }}
        >
            {/* Region Image Placeholder */}
            <div className={styles.imageContainer}>
                {region.image ? (
                    <Image
                        src={region.image}
                        alt={`${region.name} flavor profile`}
                        fill
                        className={styles.cardImage}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div
                        className={styles.imagePlaceholder}
                        style={{ background: `linear-gradient(135deg, ${getPrimaryColor()}40, ${getPrimaryColor()}20)` }}
                    >
                        <span className={styles.regionEmoji}>
                            {region.emoji || '☕'}
                        </span>
                    </div>
                )}
                <div className={styles.imageOverlay}>
                    <span className={styles.viewDetails}>View Details →</span>
                </div>
            </div>

            {/* Region Info */}
            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.name}>{region.name}</h3>
                    <span className={styles.country}>{region.country}</span>
                </div>

                <p className={styles.description}>
                    {region.description.substring(0, 140)}...
                </p>

                {/* Flavor Tags */}
                <div className={styles.flavorTags}>
                    {region.flavorProfile.slice(0, 4).map((flavor, idx) => (
                        <span key={idx} className={styles.flavorTag}>
                            {flavor}
                        </span>
                    ))}
                </div>

                {/* Quick Info */}
                <div className={styles.quickInfo}>
                    <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Altitude</span>
                        <span className={styles.infoValue}>{region.altitude}</span>
                    </div>
                    <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Harvest</span>
                        <span className={styles.infoValue}>
                            {region.harvest.split(/[-,]/)[0].trim()}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}
