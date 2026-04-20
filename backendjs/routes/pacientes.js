const express = require("express");
const Paciente = require("../models/paciente");

const router = express.Router();

// GET /api/v1/pacientes
router.get("/pacientes", async (req, res) => {
  try {
    const pacientes = await Paciente.getAll();
    res.json(pacientes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: req.__("erro_interno") });
  }
});

// GET /api/v1/pacientes/:id
router.get("/pacientes/:id", async (req, res) => {
  try {
    const paciente = await Paciente.getById(req.params.id);
    if (!paciente) {
      return res
        .status(404)
        .json({ message: req.__("paciente_nao_encontrado") });
    }
    res.json(paciente);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: req.__("erro_interno") });
  }
});

// POST /api/v1/pacientes
router.post("/pacientes", async (req, res) => {
  try {
    const paciente = await Paciente.create(req.body);
    res.status(201).json({ message: req.__("paciente_criado"), paciente });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: req.__("erro_interno") });
  }
});

// PUT /api/v1/pacientes/:id
router.put("/pacientes/:id", async (req, res) => {
  try {
    const paciente = await Paciente.getById(req.params.id);
    if (!paciente) {
      return res
        .status(404)
        .json({ message: req.__("paciente_nao_encontrado") });
    }
    const updatedPaciente = await Paciente.update(req.params.id, req.body);
    res.json({
      message: req.__("paciente_atualizado"),
      paciente: updatedPaciente,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: req.__("erro_interno") });
  }
});

// DELETE /api/v1/pacientes/:id
router.delete("/pacientes/:id", async (req, res) => {
  try {
    const paciente = await Paciente.getById(req.params.id);
    if (!paciente) {
      return res
        .status(404)
        .json({ message: req.__("paciente_nao_encontrado") });
    }
    await Paciente.delete(req.params.id);
    res.json({ message: req.__("paciente_deletado") });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: req.__("erro_interno") });
  }
});

module.exports = router;
