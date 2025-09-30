import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <header>
            <Link to='/'>Notre Site</Link>
            <nav>
                <Link to='/'>Accueil</Link>
                <Link to='/favorite'>Favoris</Link>
            </nav>
        </header>
    );
}