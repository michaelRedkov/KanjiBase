import {useParams} from "react-router-dom";
import kanjiData from "../kanji_jlpt_only.json"
import {useMemo} from "react";
import KanjiCard from "../../entities/KanjiCard/KanjiCard.jsx";

import styles from "./KanjiDetails.module.scss";

const KanjiDetails = (props) => {

    const { level, unicode} = useParams()

    const kanjiInfo = Object.values(kanjiData).find(
        (item) => item.unicode.toLowerCase() === unicode.toLowerCase()
    )

    if (!kanjiInfo) {
        return (
            <div>
                Kanji is not found
            </div>
        )
    }


    return (
        <div>
            <h1>
                {unicode}
            </h1>
            <div className={styles.container}>

                <div className={styles.container__inner}>

                    <KanjiCard
                        className={styles.card}

                        key={kanjiInfo.kanji}
                        kanji={kanjiInfo.kanji}
                    />

                    <div className={styles.infoMenu}>
                        <p
                            className={styles.infoMenu__item}
                        >
                           <strong>meanings:   </strong> {kanjiInfo.meanings.join(", ")}
                        </p>
                        <div
                            className={styles.infoMenu__item}
                        >
                            <strong>On-yomi:   </strong> {kanjiInfo.on_readings.join(", ")}
                        </div>
                        <div
                            className={styles.infoMenu__item}
                        >
                            <strong>Kun-yomi:   </strong> {kanjiInfo.kun_readings.join(", ")}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default KanjiDetails;