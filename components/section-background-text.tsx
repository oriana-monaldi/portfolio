import styles from "./section-background-text.module.css";

export function SectionBackgroundText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`${styles.layer} ${className}`} aria-hidden="true">
      <span>{text}</span>
    </div>
  );
}
