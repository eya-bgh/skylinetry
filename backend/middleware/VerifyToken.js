import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const verifyToken = async (req, res, next) => {
  // Extraction du token
  let token = req.cookies?.accessToken || 
           req.headers?.authorization?.replace('Bearer ', '') || 
           null;

  // Debug amélioré
  console.log('Token reçu:', token ? '*****' + token.slice(-5) : 'AUCUN TOKEN');
  
  if (!token || token === 'null') {
    return res.status(401).json({
      success: false,
      message: "Authentification requise",
      solution: "Connectez-vous pour obtenir un token valide"
    });
  }

  try {
    // 5. Vérification et décodage du token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 6. Récupération de l'utilisateur
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Utilisateur non trouvé"
      });
    }

    // 7. Ajout de l'utilisateur à la requête
    req.user = user;
    next();

  } catch (error) {
    console.error("Erreur de vérification du token:", error.message);

    let message = "Token invalide";
    if (error.name === "TokenExpiredError") {
      message = "Token expiré - Veuillez vous reconnecter";
    } else if (error.name === "JsonWebTokenError") {
      message = "Format de token invalide";
    }

    return res.status(401).json({
      success: false,
      message,
      error: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
};

// Alias pour compatibilité
export const protect = verifyToken;