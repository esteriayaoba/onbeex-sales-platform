import styles from './Table.module.css';
import { CSSProperties } from 'react';

export function Table({ children, style, className = '' }: { children: React.ReactNode, style?: CSSProperties, className?: string }) {
  return <div className={`${styles.tableWrapper} ${className}`} style={style}><table className={styles.table}>{children}</table></div>;
}

export function Th({ children, style, className = '' }: { children: React.ReactNode, style?: CSSProperties, className?: string }) {
  return <th className={`${styles.th} ${className}`} style={style}>{children}</th>;
}

export function Td({ children, className = '', style }: { children: React.ReactNode, className?: string, style?: CSSProperties }) {
  return <td className={`${styles.td} ${className}`} style={style}>{children}</td>;
}

export function Tr({ children, style, className = '' }: { children: React.ReactNode, style?: CSSProperties, className?: string }) {
  return <tr className={`${styles.tr} ${className}`} style={style}>{children}</tr>;
}
