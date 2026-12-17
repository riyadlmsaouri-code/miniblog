import { createRoot } from "react-dom/client";
import App from "./App";
import "./App.css";
import { FavoritesProvider } from "./context/FavoritesContext";

createRoot(document.getElementById("root")).render(

    <FavoritesProvider>
        <App />
    </FavoritesProvider>

);