import { Link } from "react-router-dom";

export default function Home() {

    return (
        <div className="home">

            <h1>MiniBlog Explorer</h1>

            <p>
                Découvrez des articles, explorez les profils
                des auteurs et sauvegardez vos articles préférés.
            </p>

            <div className="home-links">

                <Link to="/articles" className="btn">
                    Explorer les articles
                </Link>

                <Link to="/auteurs" className="btn">
                    Découvrir les auteurs
                </Link>

            </div>

        </div>
    );
}