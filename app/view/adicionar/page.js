"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./adicionar_style.module.css";

export default function AddGamePage() {
  const [platforms, setPlatforms] = useState([]);
  const [categories, setCategories] = useState([]);
  const [preview, setPreview] = useState(null); // Vista previa de imagen
  const [form, setForm] = useState({
    title: "",
    platform_id: "",
    category_id: "",
    year: "",
    cover: null,
  });
  const router = useRouter();

  // Cargar plataformas desde API
  useEffect(() => {
    fetch("/api/platform")
      .then((res) => res.json())
      .then((data) => setPlatforms(data))
      .catch((err) => console.error("Error cargando plataformas:", err));
  }, []);

  // Cargar categorías desde API
  useEffect(() => {
    fetch("/api/category")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error cargando categorías:", err));
  }, []);

  // Manejo de cambios en inputs
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "cover" && files[0]) {
      setForm((prev) => ({ ...prev, cover: files[0] }));
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("platform_id", form.platform_id);
    formData.append("category_id", form.category_id);
    formData.append("year", form.year);
    formData.append("cover", form.cover);

    const res = await fetch("/api/games", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("Juego registrado con éxito");
      router.push("/view/listar");
    } else {
      alert("Error al registrar juego");
    }
  };

  return (
    <div className={styles["games-container1"]}>
      {/* Header con título */}
      <div className={styles["games-header"]}>
        <h2>Adicionar Videojuego</h2>
      </div>

      {/* Vista previa de imagen */}
      {preview && (
        <div className={styles["preview-container"]}>
          <img src={preview} alt="Vista previa" className={styles["preview-img"]} />
        </div>
      )}

      {/* Formulario */}
      <form className={styles["game-form"]} onSubmit={handleSubmit}>
        <input
          className={styles["form-input"]}
          name="title"
          placeholder="Título"
          value={form.title}
          onChange={handleChange}
          required
        />

        <select
          className={styles["form-input"]}
          name="platform_id"
          value={form.platform_id}
          onChange={handleChange}
          required
        >
          <option value="">Seleccione Plataforma...</option>
          {platforms.map((platform) => (
            <option key={platform.id_platform} value={platform.id_platform}>
              {platform.name}
            </option>
          ))}
        </select>

        <select
          className={styles["form-input"]}
          name="category_id"
          value={form.category_id}
          onChange={handleChange}
          required
        >
          <option value="">Seleccione Categoría...</option>
          {categories.map((category) => (
            <option key={category.id_category} value={category.id_category}>
              {category.name}
            </option>
          ))}
        </select>

        <input
          className={styles["form-input"]}
          name="year"
          placeholder="Año"
          type="number"
          value={form.year}
          onChange={handleChange}
          required
        />

        <input
          className={styles["form-input"]}
          type="file"
          name="cover"
          accept="image/*"
          onChange={handleChange}
          required
        />

        <button className={styles["submit-btn"]} type="submit">
          Guardar
        </button>
      </form>
    </div>
  );
}
