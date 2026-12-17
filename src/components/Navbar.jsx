import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Navbar() {

    const { favorites } = useFavorites();

    const style = ({ isActive }) =>
        isActive ? "lien actif" : "lien";

    return (
        <nav className="navbar">

            <NavLink to="/" end className={style}>
                Accueil
            </NavLink>

            <NavLink to="/articles" className={style}>
                Articles
            </NavLink>

            <NavLink to="/auteurs" className={style}>
                Auteurs
            </NavLink>

            <NavLink to="/nouveau" className={style}>
                Nouvel article
            </NavLink>

            <NavLink to="/favoris" className={style}>
                Favoris ({favorites.length})
            </NavLink>

        </nav>
    );
}