"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "./consultar_style.module.css";

export default function ConsultarGame() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    fetch(`/api/games/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
        return res.json();
      })
      .then((data) => {
        if (!data) {
          setError("Juego no encontrado");
        } else {
          setGame(data);
        }
      })
      .catch((err) => {
        console.error("Error cargando juego:", err);
        setError("Error al cargar el juego");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className={styles.loading}>Cargando...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={() => router.back()} className={styles.backBtn}>⬅</button>
        <h2>Consultar VideoJuego</h2>
        <button onClick={() => router.push("/view/listar")} className={styles.closeBtn}>✖</button>
      </div>

      <div className={styles.coverContainer}>
        <img src={game.cover} alt={game.title} className={styles.cover} />
      </div>

      <div className={styles.infoBox}>
        <span className={styles.label1}>Título:</span>
        <span className={styles.value}>{game.title}</span>
      </div>

      <div className={styles.infoBox}>
        <span className={styles.label2}>Consola:</span>
        <span className={styles.value}>{game.platform?.name || game.platform_id}</span>
      </div>

      <div className={styles.infoBox}>
        <span className={styles.label3}>Categoría:</span>
        <span className={styles.value}>{game.category?.name || game.category_id}</span>
      </div>

      <div className={styles.infoBox}>
        <span className={styles.label4}>Año:</span>
        <span className={styles.value}>{game.year}</span>
      </div>
    </div>
  );
}
