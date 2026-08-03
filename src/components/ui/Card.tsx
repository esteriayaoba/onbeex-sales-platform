import styles from './Card.module.css';
import { CSSProperties } from 'react';

export function Card({ children, className = '', noPadding = false, style }: { children: React.ReactNode, className?: string, noPadding?: boolean, style?: CSSProperties }) {
  return (
    <div className={`${styles.card} ${noPadding ? styles.noPadding : ''} ${className}`} style={style}>
      {children}
    </div>
  );
}
