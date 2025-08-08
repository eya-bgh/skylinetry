import mongoose from "mongoose";

const internalLawSchema = new mongoose.Schema(
  {
    articleNumber: { type: String, required: true }, // ex: "1.1"
    title: { type: String, required: true }, // ex: "Purpose"
    content: { type: String, required: true }, // ex: "These internal laws outline ..."
  },
  { timestamps: true }
);

export default mongoose.model("InternalLaw", internalLawSchema);
