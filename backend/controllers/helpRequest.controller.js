import HelpRequest from "../models/helpRequest.model.js";

// Créer une requête "Need Help?"
export const createHelpRequest = async (req, res) => {
  try {
    const { userName, object, message } = req.body;
    let attachment = null;

    if (req.file) {
      attachment = req.file.filename;
    }

    const helpRequest = await HelpRequest.create({
      userName,
      object,
      message,
      attachment
    });

    res.status(201).json({ success: true, helpRequest });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
