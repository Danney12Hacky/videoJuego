"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "./editar_style.module.css";

export default function EditGameForm() {
  const { id } = useParams(); 
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    platform_id: "",
    category_id: "",
    year: "",
    cover: "",
  });

  const [platforms, setPlatforms] = useState([]);
  const [categories, setCategories] = useState([]);

  // Cargar datos del juego
  useEffect(() => {
    const fetchData = async () => {
      const resGame = await fetch(`/api/games/${id}`);
      const game = await resGame.json();

      const resPlatforms = await fetch("/api/platform");
      const platformsData = await resPlatforms.json();

      const resCategories = await fetch("/api/category");
      const categoriesData = await resCategories.json();

      setForm({
        title: game.title,
        platform_id: game.platform_id,
        category_id: game.category_id,
        year: game.year,
        cover: game.cover || "",
      });

      setPlatforms(platformsData);
      setCategories(categoriesData);
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`/api/games/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.push("/view/listar"); // redirigir a lista
  };

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.back()}>
        ←
      </button>
      <button className={styles.closeBtn} onClick={() => router.push("/view/listar")}>
        ×
      </button>

      <h2 className={styles.title}>Modificar VideoJuego</h2>

      {form.cover && (
        <div className={styles.imageContainer}>
          <img src={`/uploads/${form.cover}`} alt="Portada" className={styles.coverImage} />
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          className={styles.input}
          placeholder="Título"
          required
        />

        <select
          name="platform_id"
          value={form.platform_id}
          onChange={handleChange}
          className={styles.input}
          required
        >
          <option value="">Seleccione Plataforma...</option>
          {platforms.map((p) => (
            <option key={p.id_platform} value={p.id_platform}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          name="category_id"
          value={form.category_id}
          onChange={handleChange}
          className={styles.input}
          required
        >
          <option value="">Seleccione Categoría...</option>
          {categories.map((c) => (
            <option key={c.id_category} value={c.id_category}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="year"
          value={form.year}
          onChange={handleChange}
          className={styles.input}
          placeholder="Año"
          required
        />

        <label className={styles.fileLabel}>
          Cambiar Portada
          <input type="file" className={styles.fileInput} />
        </label>

        <button type="submit" className={styles.submitBtn}>
          Modificar
        </button>
      </form>
    </div>
  );
}
