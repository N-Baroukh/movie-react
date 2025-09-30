// Favorites.jsx
import { useEffect, useState } from "react";
import Card from "../components/Card.jsx";

export default function Favorites() {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
        setFavorites(storedFavs);
    }, []);

    return (
        <main className="p-6">
            <h2 className="text-2xl font-bold mb-4">🎬 Mes favoris</h2>
            {favorites.length > 0 ? (
                favorites.map((movie, index) => (
                    <Card key={index}>
                        <h3>{movie.title}</h3>
                        <p>{movie.release_date}</p>
                    </Card>
                ))
            ) : (
                <p>Aucun film en favori pour l’instant.</p>
            )}
        </main>
    );
}
