'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import VarietalCard from '@/components/VarietalCard/VarietalCard'
import varietals from '@/data/varietals.json'
import styles from './CoffeeQuiz.module.css'

const QUESTIONS = [
    {
        id: 'roast',
        question: "How do you like your coffee roasted?",
        options: [
            { id: 'light', label: 'Light & Bright', icon: '☀️' },
            { id: 'medium', label: 'Medium & Balanced', icon: '⚖️' },
            { id: 'dark', label: 'Dark & Bold', icon: '🌑' }
        ]
    },
    {
        id: 'flavor',
        question: "What flavors appeal to you most?",
        options: [
            { id: 'fruity', label: 'Fruity & Floral', icon: '🍓' },
            { id: 'nutty', label: 'Nutty & Chocolatey', icon: '🍫' },
            { id: 'spicy', label: 'Spicy & Earthy', icon: '🌿' }
        ]
    },
    {
        id: 'acidity',
        question: "How about acidity (brightness)?",
        options: [
            { id: 'high', label: 'I like it bright & zesty', icon: '🍋' },
            { id: 'medium', label: 'Moderate is good', icon: '🍊' },
            { id: 'low', label: 'Low acidity, smooth', icon: '🥛' }
        ]
    },
    {
        id: 'method',
        question: "How do you usually brew?",
        options: [
            { id: 'filter', label: 'Pour Over / Drip', icon: '💧' },
            { id: 'aeropress', label: 'Aeropress', icon: '🚀' },
            { id: 'espresso', label: 'Espresso / Moka', icon: '☕' },
            { id: 'immersion', label: 'French Press / Cold Brew', icon: '🧊' }
        ]
    }
]

// Simple recommendation logic base
const RECOMMENDATIONS = {
    'light-fruity': {
        id: 'yirgacheffe',
        name: 'Ethiopian Yirgacheffe',
        region: 'Sidamo Zone, Ethiopia',
        description: 'Known for its bright acidity and complex floral and fruit notes. Perfect for those who love a tea-like, delicate cup.',
        image: '/images/subregions/Yirgacheffe-Ethiopia-Falcon-Coffees.jpg',
        matchScore: 98,
        varietalId: 'ethiopian-heirloom'
    },
    'light-nutty': {
        id: 'tarrazu',
        name: 'Costa Rica Tarrazú',
        region: 'Tarrazú, Costa Rica',
        description: 'Clean and bright with a pleasant sweetness. Offers a great balance of citrus acidity and nutty undertones.',
        image: '/images/subregions/Tarrazú Costa Rica.jpg',
        matchScore: 92,
        varietalId: 'typica'
    },
    'medium-fruity': {
        id: 'nyeri',
        name: 'Kenya Nyeri',
        region: 'Nyeri, Kenya',
        description: 'Bold and juicy with distinct black currant notes. A world-class coffee that balances richness with vibrant fruitiness.',
        image: '/images/subregions/Nyeri Kenya.jpg',
        matchScore: 95,
        varietalId: 'sl28'
    },
    'medium-nutty': {
        id: 'antigua',
        name: 'Guatemala Antigua',
        region: 'Antigua, Guatemala',
        description: 'The gold standard for balanced coffee. Spicy, smoky, and chocolatey with a refined acidity.',
        image: '/images/subregions/Antigua Guatemala.jpg',
        matchScore: 94,
        varietalId: 'bourbon'
    },
    'dark-nutty': {
        id: 'cerrado',
        name: 'Brazilian Cerrado',
        region: 'Cerrado Mineiro, Brazil',
        description: 'Low acidity, creamy body, and heavy notes of chocolate and nuts. The classic comfort coffee.',
        image: '/images/subregions/Cerrado Mineiro Brazil.jpg',
        matchScore: 96,
        varietalId: 'mundo-novo'
    },
    'dark-spicy': {
        id: 'sul-de-minas',
        name: 'Brazil Sul de Minas',
        region: 'Sul de Minas, Brazil',
        description: 'Full-bodied with pronounced sweetness and chocolate-caramel notes. A simplified classic.',
        image: '/images/subregions/Sul de Minas Brazil.jpeg',
        matchScore: 93,
        varietalId: 'pacamara'
    }
}

export default function CoffeeQuiz() {
    const [currentStep, setCurrentStep] = useState(0)
    const [answers, setAnswers] = useState({})
    const [showResult, setShowResult] = useState(false)

    const handleAnswer = (optionId) => {
        const questionId = QUESTIONS[currentStep].id
        const newAnswers = { ...answers, [questionId]: optionId }
        setAnswers(newAnswers)

        if (currentStep < QUESTIONS.length - 1) {
            setTimeout(() => setCurrentStep(currentStep + 1), 300)
        } else {
            setTimeout(() => setShowResult(true), 500)
        }
    }

    const getRecommendation = () => {
        // Simplified matching logic
        const key = `${answers.roast || 'medium'}-${answers.flavor || 'nutty'}`
        // Fallback
        let rec = RECOMMENDATIONS[key]
        if (!rec) {
            if (answers.roast === 'light') rec = RECOMMENDATIONS['light-fruity']
            else if (answers.roast === 'dark') rec = RECOMMENDATIONS['dark-nutty']
            else rec = RECOMMENDATIONS['medium-nutty']
        }

        const varietal = varietals.find(v => v.id === rec.varietalId)
        return { region: rec, varietal }
    }

    const resetQuiz = () => {
        setAnswers({})
        setCurrentStep(0)
        setShowResult(false)
    }

    if (showResult) {
        const { region, varietal } = getRecommendation()
        return (
            <div className={styles.resultContainer}>
                <div className={styles.matchBadge}>Analysis Complete</div>
                <h2 className={styles.resultTitle}>Your Perfect Match</h2>

                <div className={styles.resultsGrid}>
                    {/* Region Result */}
                    <Link href={`/atlas?region=${region.id}`} className={styles.resultLink}>
                        <div className={styles.resultCard}>
                            <div className={styles.resultHeader}>
                                <h3>Recommended Region</h3>
                            </div>
                            <div className={styles.resultImageWrapper}>
                                <Image
                                    src={region.image}
                                    alt={region.name}
                                    fill
                                    className={styles.resultImage}
                                />
                            </div>
                            <div className={styles.resultContent}>
                                <div className={styles.score}>Match Score: {region.matchScore}%</div>
                                <h3>{region.name}</h3>
                                <p className={styles.region}>{region.region}</p>
                                <p className={styles.description}>{region.description}</p>
                            </div>
                        </div>
                    </Link>

                    {/* Varietal Result */}
                    {varietal && (
                        <Link href={`/beantopia?varietal=${varietal.id}`} className={styles.resultLink}>
                            <div className={styles.varietalResultWrapper}>
                                <div className={styles.resultHeader}>
                                    <h3>Recommended Varietal</h3>
                                </div>
                                <div className={styles.varietalCardWrapper}>
                                    <VarietalCard varietal={varietal} />
                                </div>
                            </div>
                        </Link>
                    )}
                </div>

                <div className={styles.actions}>
                    <button onClick={resetQuiz} className={styles.secondaryBtn}>
                        Retake Quiz
                    </button>
                </div>
            </div>
        )
    }

    const currentQuestion = QUESTIONS[currentStep]
    const progress = ((currentStep + 1) / QUESTIONS.length) * 100

    return (
        <div className={styles.quizContainer}>
            <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
            </div>

            <div className={styles.questionCard}>
                <span className={styles.stepIndicator}>Question {currentStep + 1} of {QUESTIONS.length}</span>
                <h2 className={styles.question}>{currentQuestion.question}</h2>

                <div className={styles.optionsGrid}>
                    {currentQuestion.options.map(option => (
                        <button
                            key={option.id}
                            onClick={() => handleAnswer(option.id)}
                            className={`${styles.optionBtn} ${answers[currentQuestion.id] === option.id ? styles.selected : ''}`}
                        >
                            <span className={styles.optionIcon}>{option.icon}</span>
                            <span className={styles.optionLabel}>{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
