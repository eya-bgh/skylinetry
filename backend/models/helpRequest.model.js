import mongoose from "mongoose";

const helpRequestSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true }, // ex: "John Doe"
    object: { type: String, required: true },   // ex: "Report Issue"
    message: { type: String, required: true },  // le texte du message
    attachment: { type: String },               // chemin fichier (si upload)
  },
  { timestamps: true }
);

export default mongoose.model("HelpRequest", helpRequestSchema);
