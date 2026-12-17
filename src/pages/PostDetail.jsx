import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostDetail() {

    const { id } = useParams();

    const navigate = useNavigate();
    const { isFavorite, toggleFavorite } = useFavorites();

    const { data: post, loading, error } =
        useFetch(API_URL + "/posts/" + id);

    const {
        data: comments,
        loading: loadingComments,
        error: errorComments
    } = useFetch(API_URL + "/posts/" + id + "/comments");

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (
        <div>

            <button onClick={() => navigate(-1)}>
                Retour
            </button>

            <h1>{post.title}</h1>

            <p>{post.body}</p>
            <button onClick={() => toggleFavorite(post)}>

              {isFavorite(post.id)
        ? "★ Retirer des favoris"
        : "☆ Ajouter aux favoris"}

</button>

            <Link to={"/auteurs/" + post.userId}>
                Voir l'auteur
            </Link>

            <h2>Commentaires ({comments?.length ?? 0})</h2>

            {loadingComments && <p>Chargement...</p>}

            {errorComments && <p>{errorComments}</p>}

            {comments?.map((comment) => (
                <div key={comment.id} className="commentaire">

                    <strong>{comment.email}</strong>

                    <p>{comment.body}</p>

                </div>
            ))}

        </div>
    );
}