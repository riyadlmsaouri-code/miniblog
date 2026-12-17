import { useState, useMemo } from "react";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import PostCard from "../components/PostCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostsList() {

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const articlesParPage = 10;

    const { data: posts, loading, error } =
        useFetch(API_URL + "/posts");

    const filtered = useMemo(() => {

        return (posts ?? []).filter((post) =>
            post.title.toLowerCase().includes(search.toLowerCase())
        );

    }, [posts, search]);

    const totalPages = Math.ceil(
        filtered.length / articlesParPage
    );

    const debut = (page - 1) * articlesParPage;

    const articlesAffiches = filtered.slice(
        debut,
        debut + articlesParPage
    );

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (
        <div>

            <h1>Liste des articles</h1>

            <input
                type="search"
                placeholder="Rechercher un article..."
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                }}
            />

            <p>{filtered.length} article(s) trouvé(s)</p>

            {articlesAffiches.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}

            {totalPages > 0 && (

                <div className="pagination">

                    <button
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                    >
                        Précédent
                    </button>

                    <span>
                        Page {page} sur {totalPages}
                    </span>

                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                    >
                        Suivant
                    </button>

                </div>

            )}

        </div>
    );
}