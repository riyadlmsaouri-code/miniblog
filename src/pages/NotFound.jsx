import { Link } from "react-router-dom";

export default function NotFound() {

    return (
        <div className="home">

            <h1>404</h1>

            <h2>Page introuvable</h2>

            <p>La page demandée n'existe pas.</p>

            <Link to="/" className="btn">
                Retour à l'accueil
            </Link>

        </div>
    );
}