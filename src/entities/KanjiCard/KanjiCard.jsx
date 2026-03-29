import styles from "./KanjiCard.module.scss";

const KanjiCard = ({ kanji, meanings, on_readings, onClick }) => {
    return (
        <div className={styles.card}
             onClick={onClick}>
            <div className={styles.kanji}>{kanji}</div>
        </div>
    );
};

export default KanjiCard;