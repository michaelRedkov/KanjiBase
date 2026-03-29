import React from "react";
import NotFound from "./notFound.jsx";
import {Route, Routes} from "react-router-dom";
import Dictionary from "../../pages/dictionary/Dictionary.jsx";
import JlptPage from "../../pages/jlpt/JlptPage.jsx";
import Home from "../../pages/home/Home.jsx";
import KanjiDetails from "../../pages/kanji-details/KanjiDetails.jsx";

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="dictionary" element={<Dictionary />} />
            <Route path="/jlpt/:level" element={<JlptPage />} />
            <Route path="/jlpt/:level/:unicode" element={<KanjiDetails />} />
        </Routes>
    )

}

export default AppRouter;