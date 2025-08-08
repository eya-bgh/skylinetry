import mongoose from "mongoose";
import bcrypt from "bcrypt";

const roles = ["Admin", "Master", "TeamLeader", "Agent", "ServiceProvider"];

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: roles, default: "Agent" },
  points: { type: Number, default: 0 },
  avatar: { type: String },
  team: { type: String },
  joinDate: { type: Date, default: Date.now },
  supervisor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  subordinates: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;