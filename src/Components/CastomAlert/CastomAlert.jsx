import styles from './CastomAlert.module.css';

export const CastomAlert = ({ message, onClose }) => {
    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.backdrop}>
                <div className={styles.alertBox}>
                    <p className={styles.message}>{message}</p>
                    <button onClick={onClose} className={styles.closeButton}>
                        Закрыть
                    </button>
                </div>
            </div>
        </div>
    );
};