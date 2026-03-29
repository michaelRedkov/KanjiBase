import Field from "../../../shared/ui/Field/Field.jsx";
import {useState} from "react";
import styles from "./SearchKanji.module.scss"
import Button from "../../../shared/ui/Button/Button.jsx";
const SearchKanji = ({onSearch}) => {

    const [value, setValue] = useState("");

    const handleChange = (e) => {
        const newValue = e.target.value;
        setValue(newValue)
        onSearch(newValue)
    }

    return (
        <div
            className={styles.searchMain}
        >
            <div
                className={styles.searchContainer}
            >
                <div
                className={styles.filter}
                >
                    <Button>
                        Filter
                    </Button>
                </div>
                <input
                    className={styles.KanjiSearch}
                    type="text"
                    placeholder="Search kanji..."
                    value={value}
                    onChange={handleChange}
                />
                <div>
                    <Button>
                        S
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default SearchKanji;