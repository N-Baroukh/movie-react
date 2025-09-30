export default function ButtonFav({ movie }) {
    const addToFav = () => {
        const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];

        const exists = storedFavs.find((fav) => fav.id === movie.id);
        if (!exists) {
            storedFavs.push(movie);
            localStorage.setItem("favorites", JSON.stringify(storedFavs));
            alert(`${movie.title} ajouté aux favoris !`);
        } else {
            alert(`${movie.title} est déjà dans les favoris.`);
        }
    };

    return (
        <button
            onClick={addToFav}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
            💓
        </button>
    );
}
