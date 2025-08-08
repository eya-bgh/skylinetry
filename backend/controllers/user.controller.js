import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};

export const getTeamHierarchy = async (req, res) => {
  try {
    const masters = await User.find({ role: "Master" })
      .select("-password")
      .populate({
        path: "subordinates",
        match: { role: "TeamLeader" },
        select: "-password",
        populate: {
          path: "subordinates",
          match: { role: "Agent" },
          select: "-password"
        }
      });

    res.status(200).json({
      success: true,
      data: masters,
      structure: "Master → TeamLeader → Agent"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch team hierarchy",
      error: error.message
    });
  }
};

export const createTeamLeader = async (req, res) => {
  try {
    const { name, email, password, supervisorId } = req.body;
    
    if (req.user.role !== "Master") {
      return res.status(403).json({ message: "Only Masters can create Team Leaders" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const teamLeader = await User.create({
      name,
      email,
      password: hashed,
      role: "TeamLeader",
      supervisor: supervisorId || req.user._id
    });

    // Add to supervisor's subordinates
    await User.findByIdAndUpdate(
      teamLeader.supervisor,
      { $push: { subordinates: teamLeader._id } }
    );

    res.status(201).json({
      success: true,
      user: teamLeader
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating Team Leader",
      error: error.message
    });
  }
};

export const createAgent = async (req, res) => {
  try {
    const { name, email, password, supervisorId } = req.body;

    if (req.user.role !== "TeamLeader") {
      return res.status(403).json({ message: "Only Team Leaders can create Agents" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const agent = await User.create({
      name,
      email,
      password: hashed,
      role: "Agent",
      supervisor: supervisorId || req.user._id
    });

    // Add to supervisor's subordinates
    await User.findByIdAndUpdate(
      agent.supervisor,
      { $push: { subordinates: agent._id } }
    );

    res.status(201).json({
      success: true,
      user: agent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating Agent",
      error: error.message
    });
  }
};

export const upgradeToTeamLeader = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user.points < 1000) {
      return res.status(403).json({ message: "Insufficient points" });
    }

    user.role = "TeamLeader";
    await user.save();

    res.status(200).json({
      success: true,
      message: "Upgraded to Team Leader",
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error during upgrade",
      error: error.message
    });
  }
};

export const upgradeToMaster = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user.points < 5000) {
      return res.status(403).json({ message: "Insufficient points" });
    }

    user.role = "Master";
    await user.save();

    res.status(200).json({
      success: true,
      message: "Upgraded to Master",
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error during upgrade",
      error: error.message
    });
  }
};

export const createMaster = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (req.user.role !== "Admin") {
      return res.status(403).json({ message: "Only Admins can create Masters" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const master = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "Master",
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      user: master
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating Master",
      error: error.message
    });
  }
};