import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function PostDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const { data: post, loading, error } =
        useFetch(API_URL + "/posts/" + id);

    const {
        data: comments,
        loading: loadingComments,
        error: errorComments
    } = useFetch(API_URL + "/posts/" + id + "/comments");

    if (loading) return <p>Chargement...</p>;

    if (error) return <p className="erreur">{error}</p>;

    return (
        <div>

            <button onClick={() => navigate(-1)}>
                Retour
            </button>

            <h1>{post.title}</h1>

            <p>{post.body}</p>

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