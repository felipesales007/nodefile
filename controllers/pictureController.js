const mongoose = require("mongoose");
const fs = require("fs");
const { Picture: PictureModel } = require("../models/Picture");

const pictureController = {
  create: async (req, res) => {
    try {
      req.body.src = req.file ? req.file.path : "";
      const data = new PictureModel(req.body);
      await data.save();

      res.status(201).json({ message: "Imagem criada com sucesso!" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getAll: async (req, res) => {
    try {
      const data = await PictureModel.find().sort({ createdAt: -1 });
      res
        .status(200)
        .json({ message: "Imagens encontradas com sucesso!", data });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  getById: async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "ID inválido." });
    }

    try {
      const data = await PictureModel.findById(id);
      if (!data) {
        return res.status(404).json({ error: "Imagem não encontrada!" });
      }
      res.status(200).json({ message: "Imagem encontrada com sucesso!", data });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  update: async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "ID inválido." });
    }

    try {
      req.body.src = req.file ? req.file.path : "";
      const old = await PictureModel.findById(id);
      const data = await PictureModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });

      if (!data) {
        return res.status(404).json({ error: "Imagem não encontrada!" });
      }

      await pictureController.removeFile(old);
      res.status(200).json({ message: "Imagem atualizada com sucesso!", data });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  delete: async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: "ID inválido." });
    }

    try {
      const data = await PictureModel.findByIdAndDelete(id);
      if (!data) {
        return res.status(404).json({ error: "Imagem não encontrada!" });
      }

      await pictureController.removeFile(data);
      res.status(200).json({ message: "Imagem deletada com sucesso!", data });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  removeFile: async (data) => {
    if (data && data.src) {
      try {
        fs.unlinkSync(data.src);
      } catch (error) {
        console.error("Erro ao remover arquivo:", error);
      }
    }
  },
};

module.exports = pictureController;
