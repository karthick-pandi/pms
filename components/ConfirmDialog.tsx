import Modal from './Modal';
import styles from './ConfirmDialog.module.css';

interface ConfirmDialogProps {
  open?: boolean;
  title?: string;
  children?: React.ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export default function ConfirmDialog({ open, title = 'Confirm', children, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Modal open={!!open} onClose={onCancel}>
      <div className={styles.root}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.body}>{children}</div>
        <div className={styles.actions}>
          <button className={styles.btn} onClick={onCancel}>Cancel</button>
          <button className={styles.btnPrimary} onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </Modal>
  );
}
