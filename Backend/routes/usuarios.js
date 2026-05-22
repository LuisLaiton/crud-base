import express from "express";
import db from "../db.js";

const router = express.Router();

// Obtener todos los usuarios
router.get("/", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Crear usuario
router.post("/", (req, res) => {
  const { nombre, correo, telefono } = req.body;
  db.query(
    "INSERT INTO usuarios (nombre, correo, telefono) VALUES (?, ?, ?)",
    [nombre, correo, telefono],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, nombre, correo, telefono });
    }
  );
});

// Actualizar usuario
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, correo, telefono } = req.body;
  db.query(
    "UPDATE usuarios SET nombre=?, correo=?, telefono=? WHERE id=?",
    [nombre, correo, telefono, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id, nombre, correo, telefono });
    }
  );
});

// Eliminar usuario
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM usuarios WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Usuario eliminado correctamente" });
  });
});

export default router;