import jwt from "jsonwebtoken";

/**
 * Génère les tokens JWT et configure les cookies de réponse
 * @param {Object} res - Objet réponse Express
 * @param {string} userId - ID de l'utilisateur
 * @returns {Object} - Les tokens générés (pour un éventuel usage supplémentaire)
 */
export const generateTokens = (res, userId) => {
  // 1. Génération des tokens
  const accessToken = jwt.sign(
    { userId }, 
    process.env.JWT_SECRET, 
    { expiresIn: '15m' } // 15 minutes
  );

  const refreshToken = jwt.sign(
    { userId },
    process.env.REFRESH_SECRET,
    { expiresIn: '7d' } // 7 jours
  );

  // 2. Configuration des cookies
  // Cookie pour le Access Token
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // Secure en production
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000, // 15 minutes
    path: '/' // Accessible sur tout le site
  });

  // Cookie pour le Refresh Token
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours
    path: '/api/auth/refresh-token' // Limité à la route de rafraîchissement
  });

  // 3. Retourne les tokens (optionnel)
  return { accessToken, refreshToken };
};

/**
 * Version alternative utilisée par signup (si nécessaire)
 */
export const generateTokenAndSetCookie = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '15m'
  });

  res.cookie('accessToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000
  });

  return token;
};