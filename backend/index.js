import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import { connectdb } from "./db/connectdb.js";

import authRoutes from "./routes/auth.route.js";
import newsRoutes from "./routes/news.route.js";
import serviceRoutes from "./routes/service.route.js";
import internalLawRoutes from "./routes/internalLaw.route.js";
import helpRequestRoutes from "./routes/helpRequest.route.js";
import userRoutes from "./routes/user.route.js";
import cors from "cors";
import devRoutes from "./routes/dev.route.js";




dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
}));

// Handle preflight requests
app.options('*', cors());


// Middleware
app.use(express.json()); // Pour parser JSON
app.use(cookieParser()); // Pour cookies
app.use("/api/dev", devRoutes);

// Pour servir les images si tu fais des uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use((req, res, next) => {
  console.log('=== HEADERS RECEIVED ===');
  console.log(req.headers);
  console.log('=== COOKIES RECEIVED ===');
  console.log(req.cookies);
  next();
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/internal-laws", internalLawRoutes);
app.use("/api/help-requests", helpRequestRoutes);
app.use("/api/users", userRoutes);

// Lancer serveur uniquement si MongoDB est connecté
const startServer = async () => {
  try {
    await connectdb(); // Connexion DB
    app.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to database:", error.message);
    process.exit(1); // Arrête le serveur si DB down
  }
};

startServer();
