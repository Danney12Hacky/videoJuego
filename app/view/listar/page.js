"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./listar_style.module.css"; 

export default function GamesPage() {
  const [games, setGames] = useState([]);
  const router = useRouter();

  // Cargar juegos desde la API
  useEffect(() => {
    fetch("/api/full")
      .then((res) => res.json())
      .then((data) => setGames(data))
      .catch((err) => console.error("Error cargando juegos:", err));
  }, []);

  // Función para eliminar un juego
  const handleDelete = async (id_game) => {
    if (!confirm("¿Estás seguro de eliminar este juego?")) return;

    try {
      const res = await fetch(`/api/games/${id_game}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // Actualizamos la lista local sin recargar la página
        setGames(games.filter((game) => game.id_game !== id_game));
      } else {
        console.error("Error al eliminar el juego");
      }
    } catch (error) {
      console.error("Error en la solicitud DELETE:", error);
    }
  };

  return (
    <div className={styles["games-container"]}>
      <div className={styles["games-header"]}>
        <h2>Administrar Videojuegos</h2>
        <button
          className={styles["close-btn"]}
          onClick={() => router.push("/")}
        >
          ✖
        </button>
      </div>

      <button
        className={styles["add-btn"]}
        onClick={() => router.push("/view/adicionar")}
      >
        + Adicionar
      </button>

      <div className={styles["games-list"]}>
        {games.map((game) => (
          <div key={game.id_game} className={styles["game-card"]}>
            <img
              src={game.cover}
              alt={game.title}
              className={styles["game-image"]}
            />
            <div className={styles["game-info"]}>
              <h3>{game.platform?.name || game.platform_id}</h3>
              <p>{game.title}</p>
            </div>

            <div className={styles["game-actions"]}>
              <button
                className={styles["icon-btn"]}
                onClick={() => router.push(`/view/consultar/${game.id_game}`)}              >
                🔎
              </button>
              <button
                className={styles["icon-btn"]}
                onClick={() => router.push(`/view/editar/${game.id_game}`)}
              >
                ✏️
              </button>
              <button
                className={`${styles["icon-btn"]} ${styles["delete-btn"]}`}
                onClick={() => handleDelete(game.id_game)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
