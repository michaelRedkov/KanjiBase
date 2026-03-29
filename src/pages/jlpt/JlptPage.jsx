import {Link, useNavigate, useParams} from "react-router-dom";
import kanjiData from "../kanji_jlpt_only.json"

import KanjiCard from "../../entities/KanjiCard/KanjiCard.jsx";
import JlptSelector from "../../entities/JlptSelector/JlptSelector.jsx";
import {useMemo} from "react";

import styles from "./JlptPage.module.scss";
const JlptPage = () => {

    const navigate = useNavigate();

    const {level} = useParams()

    const jlptLvl = useMemo(() => {
      return level ? Number(level.toLowerCase().replace("n", ""))
          : null
    }, [level])

    const kanjiArray = Object.values(kanjiData)

    const filteredKanji = useMemo(() => {
      if (!jlptLvl) return []
      return Object.values(kanjiData).filter((item) => item.jlpt === jlptLvl)
    }, [jlptLvl])

    console.log(filteredKanji)
    console.log(jlptLvl)
    console.log("level:", level)


    return (
        <div>
            <Link to="../" className={"Link"}>Home</Link>
            <h1>JLPT {level}</h1>
            <p>{filteredKanji.length} kanji</p>
            <hr/>
            <div className={styles.grid}>
                {filteredKanji.map((item) => (
                    <KanjiCard
                        key={item.kanji}
                        kanji={item.kanji}
                        onClick={() => {
                            console.log("Клик сработал!");
                            navigate(`/jlpt/${level}/${item.unicode}`);
                        }}
                    />
                ))}
            </div>
            <hr/>
            <JlptSelector/>
        </div>
    )
}

export default JlptPage;