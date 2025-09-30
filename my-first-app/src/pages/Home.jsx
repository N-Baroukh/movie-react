import { useState } from "react";
import Recherche from "../components/Recherche.jsx";
import movies from "../data/movies.js";
import Card from "../components/Card.jsx";
import ButtonFav from "../components/ButtonFav.jsx";

export default function Home() {
    const [recherche, setRecherche] = useState("");
    const filtredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(recherche.toLowerCase()));
    return (
        <main>
            <Recherche recherche={recherche} setRecherche={setRecherche} />

            {filtredMovies.map((movie, index) => (
                <Card key={index} path={movie.path} caracter={movie.caracter} title={movie.title} release_date={movie.release_date}>
                </Card>
            ))}
        </main>
    );
}
