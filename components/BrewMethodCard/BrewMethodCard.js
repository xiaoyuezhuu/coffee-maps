'use client'
import { useState } from 'react'
import styles from './BrewMethodCard.module.css'

export default function BrewMethodCard({ method }) {
    const [showFullGuide, setShowFullGuide] = useState(false)
    const [showTips, setShowTips] = useState(false)
    const [showTroubleshooting, setShowTroubleshooting] = useState(false)

    // Get difficulty color
    const getDifficultyColor = () => {
        if (method.difficulty.includes('Beginner')) return 'var(--color-success)'
        if (method.difficulty.includes('Advanced')) return 'var(--color-error)'
        return 'var(--color-warning)'
    }

    // Get method icon
    const getMethodIcon = () => {
        const icons = {
            v60: '☕',
            'french-press': '🫖',
            aeropress: '🔧',
            chemex: '⏳',
            espresso: '☕'
        }
        return icons[method.id] || '☕'
    }

    return (
        <div className={styles.card}>
            {/* Card Header */}
            <div className={styles.header}>
                <div className={styles.iconContainer}>
                    <span className={styles.methodIcon}>{getMethodIcon()}</span>
                </div>
                <div className={styles.titleSection}>
                    <h3 className={styles.name}>{method.name}</h3>
                    <span className={styles.category}>{method.category}</span>
                </div>
                <span
                    className={styles.difficultyBadge}
                    style={{ backgroundColor: getDifficultyColor() }}
                >
                    {method.difficulty}
                </span>
            </div>

            {/* Description */}
            <p className={styles.description}>{method.description}</p>

            {/* Quick Stats */}
            <div className={styles.quickStats}>
                <div className={styles.stat}>
                    <span className={styles.statIcon}>⏱️</span>
                    <div className={styles.statInfo}>
                        <span className={styles.statLabel}>Brew Time</span>
                        <span className={styles.statValue}>{method.brewTime}</span>
                    </div>
                </div>
                <div className={styles.stat}>
                    <span className={styles.statIcon}>☕</span>
                    <div className={styles.statInfo}>
                        <span className={styles.statLabel}>Yield</span>
                        <span className={styles.statValue}>{method.yield}</span>
                    </div>
                </div>
            </div>

            {/* Recipe Info */}
            <div className={styles.recipeSection}>
                <div className={styles.recipeItem}>
                    <span className={styles.recipeLabel}>Grind Size</span>
                    <span className={styles.recipeValue}>{method.grindSize}</span>
                </div>
                <div className={styles.recipeItem}>
                    <span className={styles.recipeLabel}>Water Temp</span>
                    <span className={styles.recipeValue}>{method.waterTemp}</span>
                </div>
                <div className={styles.recipeItem}>
                    <span className={styles.recipeLabel}>Ratio</span>
                    <span className={styles.recipeValue}>{method.ratio}</span>
                </div>
            </div>

            {/* View Full Guide Button */}
            <button
                className={styles.primaryButton}
                onClick={() => setShowFullGuide(!showFullGuide)}
            >
                {showFullGuide ? 'Hide Guide ↑' : 'View Full Brew Guide →'}
            </button>

            {/* Full Guide Expanded */}
            {showFullGuide && (
                <div className={styles.expandedGuide}>
                    {/* Equipment */}
                    <div className={styles.guideSection}>
                        <h4 className={styles.guideTitle}>Equipment Needed</h4>
                        <ul className={styles.equipmentList}>
                            {method.equipment.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Steps */}
                    <div className={styles.guideSection}>
                        <h4 className={styles.guideTitle}>Brewing Steps</h4>
                        <div className={styles.stepsList}>
                            {method.steps.map((stepObj, idx) => (
                                <div key={idx} className={styles.step}>
                                    <div className={styles.stepNumber}>{stepObj.step}</div>
                                    <div className={styles.stepContent}>
                                        <div className={styles.stepHeader}>
                                            <span className={styles.stepAction}>{stepObj.action}</span>
                                            <span className={styles.stepTime}>{stepObj.time}</span>
                                        </div>
                                        <p className={styles.stepDetail}>{stepObj.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tips */}
                    <div className={styles.guideSection}>
                        <button
                            className={styles.accordionButton}
                            onClick={() => setShowTips(!showTips)}
                        >
                            <span>💡 Pro Tips</span>
                            <span>{showTips ? '−' : '+'}</span>
                        </button>
                        {showTips && (
                            <ul className={styles.tipsList}>
                                {method.tips.map((tip, idx) => (
                                    <li key={idx}>{tip}</li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Troubleshooting */}
                    <div className={styles.guideSection}>
                        <button
                            className={styles.accordionButton}
                            onClick={() => setShowTroubleshooting(!showTroubleshooting)}
                        >
                            <span>🔧 Troubleshooting</span>
                            <span>{showTroubleshooting ? '−' : '+'}</span>
                        </button>
                        {showTroubleshooting && (
                            <div className={styles.troubleshootingList}>
                                {Object.entries(method.troubleshooting).map(([problem, solution]) => (
                                    <div key={problem} className={styles.troubleshootItem}>
                                        <span className={styles.problem}>
                                            {problem.replace(/([A-Z])/g, ' $1').trim()}:
                                        </span>
                                        <span className={styles.solution}>{solution}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Ideal For */}
                    <div className={styles.guideSection}>
                        <h4 className={styles.guideTitle}>Ideal For</h4>
                        <div className={styles.idealForList}>
                            {method.idealFor.map((item, idx) => (
                                <span key={idx} className={styles.idealTag}>{item}</span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
