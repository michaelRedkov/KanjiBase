import {Link, useNavigate} from "react-router-dom";
import styles from "./home.module.css";
import JlptCard from "../../entities/JlptCard/JlptCard.jsx";
import {useState} from "react";
import SearchKanji from "../../features/search-kanji/ui/SearchKanji.jsx";
import JlptSelector from "../../entities/JlptSelector/JlptSelector.jsx";

const Home = () => {

    const navigate = useNavigate();

    const [query, setQuery] = useState("");

    const handleSearch = (value) => {
        setQuery(value)
    }

    return (
        <div>
            <h1>~漢字 Base~</h1>

            <SearchKanji onSearch={handleSearch}/>
            <div>Search: {query}</div>

            <div>
                <h2>JLPT levels</h2>
                <JlptSelector/>
            </div>
            <Link to="/Dictionary">Dictionary</Link>
        </div>
    )
}

export default Home;