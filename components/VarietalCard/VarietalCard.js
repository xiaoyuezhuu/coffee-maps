'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './VarietalCard.module.css'

export default function VarietalCard({ varietal, onSelect }) {
    const [isHovered, setIsHovered] = useState(false)

    // Get primary flavor color based on first flavor characteristic
    const getPrimaryColor = () => {
        const flavorColors = {
            floral: 'var(--color-ethiopian-berry)',
            berry: 'var(--color-ethiopian-berry)',
            fruit: 'var(--color-ethiopian-berry)',
            fruity: 'var(--color-ethiopian-berry)',
            citrus: 'var(--color-colombian-citrus)',
            chocolate: 'var(--color-guatemalan-cocoa)',
            cocoa: 'var(--color-guatemalan-cocoa)',
            nuts: 'var(--color-brazilian-nut)',
            nutty: 'var(--color-brazilian-nut)',
            sweet: 'var(--color-colombian-citrus)',
            spicy: 'var(--color-kenyan-tomato)',
            tea: 'var(--color-success)',
            herbal: 'var(--color-success)'
        }

        const primaryFlavor = varietal.flavorProfile?.[0]?.toLowerCase() || ''
        // Check if any key is part of the flavor string (partial match)
        const matchedKey = Object.keys(flavorColors).find(key => primaryFlavor.includes(key))
        return flavorColors[matchedKey] || 'var(--color-primary)'
    }

    return (
        <div
            className={styles.card}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => onSelect(varietal)}
            style={{
                '--card-accent': getPrimaryColor()
            }}
        >
            {/* Varietal Image */}
            <div className={styles.imageContainer}>
                {varietal.image ? (
                    <Image
                        src={varietal.image}
                        alt={`${varietal.name} flavor profile`}
                        fill
                        className={styles.cardImage}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div
                        className={styles.imagePlaceholder}
                        style={{ background: `linear-gradient(135deg, ${getPrimaryColor()}40, ${getPrimaryColor()}20)` }}
                    >
                        <span className={styles.varietalEmoji}>
                            ☕
                        </span>
                    </div>
                )}
                <div className={styles.imageOverlay}>
                    <span className={styles.viewDetails}>View Details →</span>
                </div>
            </div>

            {/* Varietal Info */}
            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.name}>{varietal.name}</h3>
                    <span className={styles.origin}>{varietal.origin}</span>
                </div>

                <p className={styles.description}>
                    {varietal.description.length > 120
                        ? `${varietal.description.substring(0, 120)}...`
                        : varietal.description}
                </p>

                {/* Flavor Tags */}
                <div className={styles.flavorTags}>
                    {varietal.flavorProfile.slice(0, 4).map((flavor, idx) => (
                        <span key={idx} className={styles.flavorTag}>
                            {flavor}
                        </span>
                    ))}
                </div>

                {/* Quick Info */}
                <div className={styles.quickInfo}>
                    <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Family</span>
                        <span className={styles.infoValue}>{varietal.family}</span>
                    </div>
                    <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Altitude</span>
                        <span className={styles.infoValue}>
                            {varietal.idealAltitude.split('-')[0].trim()}+ m
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}
