import { Section } from '@/components/Section';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <Section>
      <div className={`flow ${styles.content}`}>
        <h1 className={`text-balance ${styles.title}`}>
          Your Name Here
        </h1>
        <p className={styles.subtitle}>
          A short tagline about what you do and what makes you unique.
        </p>
      </div>
    </Section>
  );
}
