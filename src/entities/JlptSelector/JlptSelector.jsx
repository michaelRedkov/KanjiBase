import JlptCard from "../JlptCard/JlptCard.jsx";
import styles from "./JlptSelector.module.scss";
import {useNavigate} from "react-router-dom";

const JlptSelector = (props) => {

    const navigate = useNavigate();

    return (
        <div>
            <JlptCard
                className={`${styles.jlptCardN5} ${styles.jlptCard}`}
                onClick={() => navigate("/jlpt/N5")}
            >
                N5
            </JlptCard>
            <JlptCard
                className={`${styles.jlptCardN4} ${styles.jlptCard}`}
                onClick={() => navigate("/jlpt/N4")}
            >
                N4
            </JlptCard>
            <JlptCard
                className={`${styles.jlptCardN3} ${styles.jlptCard}`}
                onClick={() => navigate("/jlpt/N3")}
            >
                N3
            </JlptCard>
            <JlptCard
                className={`${styles.jlptCardN2} ${styles.jlptCard}`}
                onClick={() => navigate("/jlpt/N2")}
            >
                N2
            </JlptCard>
            <JlptCard
                className={`${styles.jlptCardN1} ${styles.jlptCard}`}
                onClick={() => navigate("/jlpt/N1")}
            >
                N1
            </JlptCard>
        </div>
    )
}

export default JlptSelector