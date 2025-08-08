import InternalLaw from "../models/internalLaw.model.js";

// Récupérer toutes les lois
export const getAllLaws = async (req, res) => {
  try {
    const laws = await InternalLaw.find().sort({ articleNumber: 1 });
    res.json({ success: true, laws });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Ajouter une loi
export const createLaw = async (req, res) => {
  try {
    const { articleNumber, title, content } = req.body;
    const law = await InternalLaw.create({ articleNumber, title, content });
    res.status(201).json({ success: true, law });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
