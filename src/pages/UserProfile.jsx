import { useParams, Link, useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UserProfile() {

    const { id } = useParams();

    const navigate = useNavigate();

    const { data: user, loading, error } =
        useFetch(API_URL + "/users/" + id);

    const {
        data: posts,
        loading: loadingPosts,
        error: errorPosts
    } = useFetch(API_URL + "/users/" + id + "/posts");

         if (loading) return <Loader />;

if (error) return <ErrorMessage message={error} />;

    return (
        <div>

            <button onClick={() => navigate(-1)}>
                Retour
            </button>

            <h1>{user.name}</h1>

            <p>Email : {user.email}</p>

            <p>Ville : {user.address.city}</p>

            <h2>Ses articles</h2>

            {loadingPosts && <p>Chargement...</p>}

            {errorPosts && <p>{errorPosts}</p>}

            <ul>
                {posts?.map((post) => (
                    <li key={post.id}>
                        <Link to={"/articles/" + post.id}>
                            {post.title}
                        </Link>
                    </li>
                ))}
            </ul>

        </div>
    );
}