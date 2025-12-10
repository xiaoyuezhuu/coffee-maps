'use client'
import CoffeeQuiz from '@/components/CoffeeQuiz/CoffeeQuiz'
import styles from './page.module.css'

export default function FindCoffeePage() {
    return (
        <div className={styles.page}>
            <div className={`container ${styles.container}`}>
                <header className={styles.header}>
                    <h1 className={styles.title}>Find Your Perfect Coffee</h1>
                    <p className={styles.subtitle}>
                        Take our 30-second quiz to discover beans that match your taste profile.
                    </p>
                </header>

                <main className={styles.main}>
                    <CoffeeQuiz />
                </main>
            </div>
        </div>
    )
}
