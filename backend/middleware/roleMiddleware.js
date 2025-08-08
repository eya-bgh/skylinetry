// backend/middleware/roleMiddleware.js
export const authorizeRoles = (...requiredRoles) => {
  return (req, res, next) => {
    // 1. Vérification de l'authentification
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: "Authentification requise",
        solution: "Connectez-vous avec un compte valide"
      });
    }

    // 2. Vérification hiérarchique des rôles
    const roleHierarchy = {
      Admin: 4,
      Master: 3,
      TeamLeader: 2,
      Agent: 1,
      ServiceProvider: 0
    };

    // 3. Deux modes de vérification :
    //    - Soit le rôle exact est requis
    //    - Soit un niveau minimal est requis (préfixe 'min-')
    const hasAccess = requiredRoles.some(role => {
      if (role.startsWith('min-')) {
        const minRole = role.replace('min-', '');
        return roleHierarchy[req.user.role] >= roleHierarchy[minRole];
      }
      return req.user.role === role;
    });

    // 4. Gestion du refus
    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        message: `Accès refusé. Rôle requis: ${requiredRoles.join(" ou ")}`,
        yourRole: req.user.role,
        requiredHierarchy: roleHierarchy
      });
    }

    // 5. Accès autorisé
    next();
  };
};

// Fonction utilitaire pour les scénarios spécifiques
export const validateTeamLeadership = (req, res, next) => {
  if (req.user.role === 'TeamLeader') {
    // Vérification supplémentaire pour les TeamLeaders
    if (!req.user.subordinates || req.user.subordinates.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Vous devez avoir au moins un agent dans votre équipe"
      });
    }
  }
  next();
};