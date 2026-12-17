import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function NewPost() {

    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [sending, setSending] = useState(false);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!title.trim() || !body.trim()) {
            setMessage("Tous les champs sont obligatoires.");
            return;
        }

        setSending(true);

        try {

            const res = await fetch(API_URL + "/posts", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title,
                    body,
                    userId: 1
                })
            });

            if (!res.ok) {
                throw new Error("Erreur lors de l'envoi");
            }

            const created = await res.json();

            setMessage(`Article créé avec succès ! ID : ${created.id}`);

            setTimeout(() => {
                navigate("/articles");
            }, 1500);

        } catch {

            setMessage("Échec de l'envoi, réessayez.");
            setSending(false);

        }
    };

    return (
        <div>

            <h1>Nouvel article</h1>

            <form onSubmit={handleSubmit}>

                <label>Titre</label>

                <input
                    type="text"
                    placeholder="Titre de l'article"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label>Contenu</label>

                <textarea
                    placeholder="Contenu de l'article"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />

                <button type="submit" disabled={sending}>
                    {sending ? "Envoi..." : "Publier"}
                </button>

                {message && <p>{message}</p>}

            </form>

        </div>
    );
}