import styles from './Section.module.css';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: 'default' | 'muted' | 'accent';
  id?: string;
}

export function Section({
  children,
  className = '',
  background = 'default',
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[background]} ${className}`.trim()}
    >
      <div className={`container ${styles.inner}`}>{children}</div>
    </section>
  );
}
