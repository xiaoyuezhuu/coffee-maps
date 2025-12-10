'use client'
import { useState } from 'react'
import styles from './ProcessCard.module.css'

export default function ProcessCard({ process }) {
    const [showAllSteps, setShowAllSteps] = useState(false)
    const [showDetails, setShowDetails] = useState(false)

    // Get color based on process type
    const getProcessColor = () => {
        const colors = {
            washed: '#0891B2',
            natural: '#C75B7A',
            honey: '#D97706',
            anaerobic: '#F4A261',
            'wet-hulled': '#A67B5B',
            experimental: '#E76F51'
        }
        return colors[process.id] || '#D97706'
    }

    const processColor = getProcessColor()

    return (
        <div className={styles.card}>
            {/* Top accent bar */}
            <div className={styles.accentBar} style={{ backgroundColor: processColor }} />

            {/* Header */}
            <div className={styles.header}>
                <div className={styles.iconCircle} style={{ backgroundColor: `${processColor}20` }}>
                    <span className={styles.icon}>
                        {process.id === 'washed' && '💧'}
                        {process.id === 'natural' && '☀️'}
                        {process.id === 'honey' && '🍯'}
                        {process.id === 'anaerobic' && '🧪'}
                        {process.id === 'wet-hulled' && '🌧️'}
                        {process.id === 'experimental' && '⚗️'}
                    </span>
                </div>
                <h3 className={styles.name}>{process.name}</h3>
            </div>

            {/* Description */}
            <p className={styles.description}>{process.description}</p>

            {/* Key characteristics */}
            <div className={styles.characteristics}>
                <div className={styles.charItem}>
                    <span className={styles.charLabel}>Water Use</span>
                    <span className={styles.charValue}>{process.waterUsage}</span>
                </div>
                <div className={styles.charItem}>
                    <span className={styles.charLabel}>Acidity</span>
                    <span className={styles.charValue}>{process.flavorImpact.acidity.split(',')[0]}</span>
                </div>
                <div className={styles.charItem}>
                    <span className={styles.charLabel}>Body</span>
                    <span className={styles.charValue}>{process.flavorImpact.body.split(',')[0]}</span>
                </div>
            </div>

            {/* Flavor notes */}
            <div className={styles.flavorNotes}>
                {process.flavorImpact.commonNotes.slice(0, 4).map((note, idx) => (
                    <span
                        key={idx}
                        className={styles.flavorTag}
                        style={{ backgroundColor: `${processColor}` }}
                    >
                        {note}
                    </span>
                ))}
            </div>

            {/* Steps preview */}
            <div className={styles.stepsPreview}>
                <h4 className={styles.sectionTitle}>Process Steps</h4>
                <ol className={styles.stepsList}>
                    {process.steps.slice(0, showAllSteps ? undefined : 3).map((step, idx) => (
                        <li key={idx} className={styles.stepItem}>{step}</li>
                    ))}
                </ol>
                {process.steps.length > 3 && (
                    <button
                        className={styles.showMoreBtn}
                        onClick={() => setShowAllSteps(!showAllSteps)}
                        type="button"
                    >
                        {showAllSteps ? '← Show less' : `↓ Show ${process.steps.length - 3} more steps`}
                    </button>
                )}
            </div>

            {/* Toggle details button */}
            <button
                className={styles.detailsBtn}
                onClick={() => setShowDetails(!showDetails)}
                style={{ borderColor: processColor, color: processColor }}
                type="button"
            >
                {showDetails ? 'Hide Details' : 'View Full Details'}
            </button>

            {/* Detailed info (conditionally shown) */}
            {showDetails && (
                <div className={styles.detailsSection}>
                    {process.advantagesDisadvantages?.advantages && (
                        <div className={styles.detailBlock}>
                            <h4 className={styles.detailTitle}>✓ Advantages</h4>
                            <ul className={styles.detailList}>
                                {process.advantagesDisadvantages.advantages.map((adv, idx) => (
                                    <li key={idx}>{adv}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {process.advantagesDisadvantages?.disadvantages && (
                        <div className={styles.detailBlock}>
                            <h4 className={styles.detailTitle}>✗ Challenges</h4>
                            <ul className={styles.detailList}>
                                {process.advantagesDisadvantages.disadvantages.map((dis, idx) => (
                                    <li key={idx}>{dis}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {process.exampleCoffees && process.exampleCoffees.length > 0 && (
                        <div className={styles.detailBlock}>
                            <h4 className={styles.detailTitle}>Try These Coffees</h4>
                            <div className={styles.examples}>
                                {process.exampleCoffees.slice(0, 3).map((coffee, idx) => (
                                    <span key={idx} className={styles.exampleTag}>{coffee}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
