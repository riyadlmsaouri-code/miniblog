import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function UsersList() {

    const { data: users, loading, error } =
        useFetch(API_URL + "/users");

    if (loading) return <p>Chargement...</p>;

    if (error) return <p className="erreur">{error}</p>;

    return (
        <div>
            <h1>Liste des auteurs</h1>

            {users.map((user) => (
                <div key={user.id} className="card">

                    <h2>{user.name}</h2>
                    <p>Email : {user.email}</p>
                    <p>Ville : {user.address.city}</p>

                    <Link to={"/auteurs/" + user.id}>
                        Voir le profil
                    </Link>

                </div>
            ))}
        </div>
    );
}