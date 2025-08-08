import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";

const router = express.Router();

/**
 * Route temporaire pour créer un Admin initial.
 * 
 * IMPORTANT :
 * - Cette route doit être appelée **UNE SEULE FOIS** pour créer le Super Admin.
 * - Après création, il faut **désactiver ou supprimer cette route** pour éviter les failles de sécurité.
 */
router.post("/create-admin", async (req, res) => {
  try {
    // Vérifier si l'admin existe déjà (pour éviter doublons)
    const existingAdmin = await User.findOne({ email: "admin@skyline.com" });
    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "Admin already exists",
      });
    }

    // Créer l'utilisateur Admin avec les informations de base
    const admin = await User.create({
      name: "Super Admin",
      email: "admin@skyline.com",
      password: "123456",
      role: "Admin",
      username: "admin",  // si tu utilises ce champ dans ton modèle
      points: 0,
    });

    // Répondre avec succès, sans renvoyer le mot de passe
    res.status(201).json({
      success: true,
      message: "Admin created successfully",
      user: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Error creating admin:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
