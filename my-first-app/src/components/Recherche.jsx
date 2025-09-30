export default function Recherche({ recherche, setRecherche }) {
    return (
        <div className="p-6 max-w-xl mx-auto">
            <input
                type="text"
                placeholder="Rechercher un film"
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                className="w-full border-2 border-gray-300 p-2 rounded-md mb-4"
            />
        </div>
    );
}
