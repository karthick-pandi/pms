import styles from './Modal.module.css';
import type { ReactNode } from 'react';

interface ModalProps {
  children?: ReactNode;
  open?: boolean;
  onClose?: () => void;
}

export default function Modal({ children, open, onClose }: ModalProps) {
  if (!open) return null;
  return (
    <div className={styles.backdrop} onClick={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className={styles.panel}>{children}</div>
    </div>
  );
}
